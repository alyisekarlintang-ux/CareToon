import { useEffect, useMemo, useState } from 'react';
import {
  collection,
  deleteDoc,
  doc,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  Timestamp,
  updateDoc,
} from 'firebase/firestore';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  LogIn,
  LogOut,
  Monitor,
  Search,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useUserSession } from '../context/UserSessionContext';
import { db, handleFirestoreError, isAdminEmail, OperationType } from '../firebase';

interface VisitorSessionRecord {
  id: string;
  sessionId: string;
  visitorName: string;
  visitorEmail: string;
  status: 'active' | 'signed_out';
  language: 'id' | 'en';
  deviceSummary: string;
  isAdminVerified: boolean;
  loggedInAt: Timestamp | null;
  lastActiveAt: Timestamp | null;
}

interface AnalyzedSession {
  record: VisitorSessionRecord;
  presence: 'online' | 'idle' | 'signed_out';
  suspiciousReasons: string[];
  isCurrentDevice: boolean;
}

interface ActiveSessionsPanelProps {
  onSwitchGoogle: () => void;
}

const ONLINE_WINDOW_MS = 5 * 60 * 1000;
const IDLE_WINDOW_MS = 30 * 60 * 1000;
const RAPID_LOGIN_WINDOW_MS = 60 * 60 * 1000;

export function ActiveSessionsPanel({ onSwitchGoogle }: ActiveSessionsPanelProps) {
  const { t, lang } = useLanguage();
  const { visitor, adminEmail, isAuthReady, isAdmin } = useUserSession();
  const [sessions, setSessions] = useState<VisitorSessionRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [permissionError, setPermissionError] = useState(false);
  const [filter, setFilter] = useState<'all' | 'online' | 'suspicious'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [busyId, setBusyId] = useState<string | null>(null);
  const [nowMs, setNowMs] = useState(() => Date.now());

  useEffect(() => {
    const timer = window.setInterval(() => setNowMs(Date.now()), 30_000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!isAuthReady || !isAdmin) {
      setSessions([]);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setPermissionError(false);

    const sessionsQuery = query(
      collection(db, 'visitorSessions'),
      orderBy('lastActiveAt', 'desc'),
      limit(100)
    );

    const unsubscribe = onSnapshot(
      sessionsQuery,
      (snapshot) => {
        const rows: VisitorSessionRecord[] = snapshot.docs.map((docSnap) => {
          const data = docSnap.data();
          return {
            id: docSnap.id,
            sessionId: typeof data.sessionId === 'string' ? data.sessionId : docSnap.id,
            visitorName: typeof data.visitorName === 'string' ? data.visitorName : '',
            visitorEmail: typeof data.visitorEmail === 'string' ? data.visitorEmail : '',
            status: data.status === 'signed_out' ? 'signed_out' : 'active',
            language: data.language === 'en' ? 'en' : 'id',
            deviceSummary: typeof data.deviceSummary === 'string' ? data.deviceSummary : 'Web Browser',
            isAdminVerified: Boolean(data.isAdminVerified),
            loggedInAt: data.loggedInAt instanceof Timestamp ? data.loggedInAt : null,
            lastActiveAt: data.lastActiveAt instanceof Timestamp ? data.lastActiveAt : null,
          };
        });
        setSessions(rows);
        setPermissionError(false);
        setIsLoading(false);
      },
      (error) => {
        setIsLoading(false);
        setPermissionError(true);
        try {
          handleFirestoreError(error, OperationType.LIST, 'visitorSessions');
        } catch {
          // Structured error logged while rendering clear inline permission banner
        }
      }
    );

    return () => unsubscribe();
  }, [isAuthReady, isAdmin]);

  const analyzedSessions = useMemo<AnalyzedSession[]>(() => {
    const activeSessionsByEmail = new Map<string, number>();
    const namesByEmail = new Map<string, Set<string>>();
    const recentLoginsByEmail = new Map<string, number>();

    for (const row of sessions) {
      const emailKey = row.visitorEmail.trim().toLowerCase();
      const nameKey = row.visitorName.trim().toLowerCase();
      const lastActiveMs = row.lastActiveAt ? row.lastActiveAt.toMillis() : nowMs;
      const loggedInMs = row.loggedInAt ? row.loggedInAt.toMillis() : lastActiveMs;

      if (row.status === 'active' && nowMs - lastActiveMs <= IDLE_WINDOW_MS) {
        activeSessionsByEmail.set(emailKey, (activeSessionsByEmail.get(emailKey) ?? 0) + 1);
      }

      if (nameKey) {
        const set = namesByEmail.get(emailKey) ?? new Set<string>();
        set.add(nameKey);
        namesByEmail.set(emailKey, set);
      }

      if (nowMs - loggedInMs <= RAPID_LOGIN_WINDOW_MS) {
        recentLoginsByEmail.set(emailKey, (recentLoginsByEmail.get(emailKey) ?? 0) + 1);
      }
    }

    return sessions.map((record) => {
      const lastActiveMs = record.lastActiveAt ? record.lastActiveAt.toMillis() : nowMs;
      const ageMs = Math.max(0, nowMs - lastActiveMs);
      let presence: 'online' | 'idle' | 'signed_out' = 'signed_out';
      if (record.status === 'active') {
        if (ageMs <= ONLINE_WINDOW_MS) {
          presence = 'online';
        } else if (ageMs <= IDLE_WINDOW_MS) {
          presence = 'idle';
        }
      }

      const emailKey = record.visitorEmail.trim().toLowerCase();
      const suspiciousReasons: string[] = [];

      if (isAdminEmail(emailKey) && !record.isAdminVerified) {
        suspiciousReasons.push(t.sessionsMonitor.flagUnverifiedAdminEmail);
      }

      const activeDeviceCount = activeSessionsByEmail.get(emailKey) ?? 0;
      if (presence !== 'signed_out' && activeDeviceCount > 1) {
        suspiciousReasons.push(
          t.sessionsMonitor.flagMultiDevice.replace('{count}', String(activeDeviceCount))
        );
      }

      const distinctNames = namesByEmail.get(emailKey)?.size ?? 0;
      if (distinctNames > 1) {
        suspiciousReasons.push(t.sessionsMonitor.flagNameMismatch);
      }

      const rapidCount = recentLoginsByEmail.get(emailKey) ?? 0;
      if (rapidCount >= 4) {
        suspiciousReasons.push(t.sessionsMonitor.flagRapidLogins);
      }

      return {
        record,
        presence,
        suspiciousReasons,
        isCurrentDevice: Boolean(visitor && visitor.sessionId === record.sessionId),
      };
    });
  }, [sessions, nowMs, visitor, t.sessionsMonitor]);

  const onlineCount = useMemo(
    () => analyzedSessions.filter((item) => item.presence === 'online').length,
    [analyzedSessions]
  );

  const suspiciousCount = useMemo(
    () => analyzedSessions.filter((item) => item.suspiciousReasons.length > 0).length,
    [analyzedSessions]
  );

  const filteredSessions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return analyzedSessions.filter((item) => {
      if (filter === 'online' && item.presence !== 'online') return false;
      if (filter === 'suspicious' && item.suspiciousReasons.length === 0) return false;
      if (!q) return true;
      return (
        item.record.visitorName.toLowerCase().includes(q) ||
        item.record.visitorEmail.toLowerCase().includes(q) ||
        item.record.deviceSummary.toLowerCase().includes(q)
      );
    });
  }, [analyzedSessions, filter, searchQuery]);

  const formatDate = (ts?: Timestamp | null) => {
    if (!ts) return '—';
    return ts.toDate().toLocaleString(lang === 'id' ? 'id-ID' : 'en-US', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const formatRelative = (ts?: Timestamp | null) => {
    if (!ts) return '—';
    const diffMs = Math.max(0, nowMs - ts.toMillis());
    const mins = Math.floor(diffMs / 60_000);
    if (mins < 1) return t.sessionsMonitor.justNow;
    if (mins < 60) return t.sessionsMonitor.minutesAgo.replace('{n}', String(mins));
    const hours = Math.floor(mins / 60);
    if (hours < 24) return t.sessionsMonitor.hoursAgo.replace('{n}', String(hours));
    return formatDate(ts);
  };

  const handleMarkSignedOut = async (session: VisitorSessionRecord) => {
    setBusyId(session.id);
    const path = `visitorSessions/${session.id}`;
    try {
      await updateDoc(doc(db, 'visitorSessions', session.id), {
        status: 'signed_out',
        lastActiveAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    } finally {
      setBusyId(null);
    }
  };

  const handleDeleteLog = async (sessionId: string) => {
    setBusyId(sessionId);
    const path = `visitorSessions/${sessionId}`;
    try {
      await deleteDoc(doc(db, 'visitorSessions', sessionId));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    } finally {
      setBusyId(null);
    }
  };

  if (permissionError) {
    return (
      <div
        role="alert"
        className="py-8 px-5 text-center rounded-2xl bg-[#FEE4E2]/55 border border-[#FECDCA] space-y-4"
      >
        <p className="text-sm font-semibold text-[#B42318]">
          {t.sessionsMonitor.permissionError} ({adminEmail ?? '—'})
        </p>
        <button
          type="button"
          onClick={onSwitchGoogle}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#FFC93C] text-[#1F3A70] font-extrabold text-xs hover:bg-[#FFD35C] transition-colors cursor-pointer"
        >
          <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
          {t.inbox.switchGoogleBtn}
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Compact KPI summary strip */}
      <div className="grid grid-cols-3 divide-x divide-[#D6E4F5] rounded-2xl bg-white border border-[#D6E4F5] overflow-hidden">
        <div className="px-3.5 py-3">
          <p className="text-[11px] font-bold text-[#4B638C] truncate">
            {t.sessionsMonitor.onlineNowCount}
          </p>
          <p className="font-display text-xl font-extrabold text-[#16A34A] tabular-nums mt-0.5">
            {onlineCount}
          </p>
        </div>
        <div className="px-3.5 py-3">
          <p className="text-[11px] font-bold text-[#4B638C] truncate">
            {t.sessionsMonitor.totalCount}
          </p>
          <p className="font-display text-xl font-extrabold text-[#1F3A70] tabular-nums mt-0.5">
            {sessions.length}
          </p>
        </div>
        <div className="px-3.5 py-3">
          <p className="text-[11px] font-bold text-[#4B638C] truncate">
            {t.sessionsMonitor.suspiciousCount}
          </p>
          <p
            className={`font-display text-xl font-extrabold tabular-nums mt-0.5 ${
              suspiciousCount > 0 ? 'text-[#B42318]' : 'text-[#1F3A70]'
            }`}
          >
            {suspiciousCount}
          </p>
        </div>
      </div>

      {/* Filter segmented bar + search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="flex items-center gap-1.5 flex-wrap">
          {(['all', 'online', 'suspicious'] as const).map((tab) => {
            const label =
              tab === 'all'
                ? t.sessionsMonitor.filterAll
                : tab === 'online'
                ? t.sessionsMonitor.filterOnline
                : t.sessionsMonitor.filterSuspicious;
            const active = filter === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? tab === 'suspicious'
                      ? 'bg-[#B42318] text-white'
                      : 'bg-[#2F5FB3] text-white'
                    : 'bg-[#DCEBFA] text-[#1F3A70] hover:bg-[#C6DCF5]'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <div className="relative flex-1 sm:max-w-[14rem]">
          <Search
            className="h-3.5 w-3.5 text-[#5F78A0] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.sessionsMonitor.searchPlaceholder}
            aria-label={t.sessionsMonitor.searchPlaceholder}
            className="w-full rounded-xl bg-white border border-[#C6DCF5] pl-8 pr-3 py-1.5 text-xs text-[#1F3A70] placeholder:text-[#5F78A0] focus:border-[#2F5FB3]"
          />
        </div>
      </div>

      {isLoading ? (
        <p className="py-10 text-center text-sm font-semibold text-[#4B638C]">
          {t.sessionsMonitor.loadingSessions}
        </p>
      ) : filteredSessions.length === 0 ? (
        <div className="py-10 text-center rounded-2xl bg-[#DCEBFA]/45 border border-[#D6E4F5]">
          <p className="text-sm font-semibold text-[#4B638C]">{t.sessionsMonitor.emptySessions}</p>
        </div>
      ) : (
        <ul className="space-y-3">
          {filteredSessions.map(({ record, presence, suspiciousReasons, isCurrentDevice }) => {
            const isFlagged = suspiciousReasons.length > 0;
            const statusText =
              presence === 'online'
                ? t.sessionsMonitor.statusOnline
                : presence === 'idle'
                ? t.sessionsMonitor.statusIdle
                : t.sessionsMonitor.statusSignedOut;
            const statusClasses =
              presence === 'online'
                ? 'bg-[#BFE8D6] text-[#14533D]'
                : presence === 'idle'
                ? 'bg-[#FEF0C7] text-[#92400E]'
                : 'bg-[#E5EDF8] text-[#4B638C]';

            return (
              <li
                key={record.id}
                className={`rounded-2xl bg-white p-4 space-y-2.5 border ${
                  isFlagged ? 'border-[#FDA29B]' : 'border-[#D6E4F5]'
                }`}
              >
                {/* Top row: Name + Presence status + Admin badge */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2 min-w-0">
                    <span className="font-display text-sm sm:text-base font-extrabold text-[#1F3A70] truncate">
                      {record.visitorName || t.inbox.anonymousSender}
                    </span>

                    {record.isAdminVerified && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-[#14533D]">
                        <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        {t.sessionsMonitor.verifiedAdminTag}
                      </span>
                    )}

                    {isCurrentDevice && (
                      <span className="text-[11px] font-bold text-[#2F5FB3]">
                        · {t.sessionsMonitor.currentDeviceTag}
                      </span>
                    )}
                  </div>

                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-extrabold shrink-0 ${statusClasses}`}
                  >
                    {presence === 'online' ? (
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    ) : presence === 'idle' ? (
                      <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    ) : (
                      <LogOut className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    )}
                    {statusText}
                  </span>
                </div>

                {/* Unboxed metadata row: Email · Device · Language */}
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#4B638C] font-semibold">
                  <span className="text-[#1F3A70] break-all">{record.visitorEmail}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1">
                    <Monitor className="h-3.5 w-3.5 text-[#5F78A0] shrink-0" aria-hidden="true" />
                    {record.deviceSummary}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="uppercase">{record.language}</span>
                </div>

                {/* Suspicious warning reasons */}
                {isFlagged && (
                  <div
                    role="status"
                    className="rounded-xl bg-[#FEF3F2] border border-[#FECDCA] px-3 py-2 text-xs text-[#B42318] space-y-1"
                  >
                    {suspiciousReasons.map((reason) => (
                      <p key={reason} className="flex items-start gap-1.5 font-bold">
                        <AlertTriangle className="h-3.5 w-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{reason}</span>
                      </p>
                    ))}
                  </div>
                )}

                {/* Bottom timestamps + moderation controls */}
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-[#EBF2FB] text-xs">
                  <div className="text-[#5F78A0] font-medium tabular-nums">
                    <span>
                      {t.sessionsMonitor.loggedInLabel}: {formatDate(record.loggedInAt)}
                    </span>
                    <span className="mx-1.5" aria-hidden="true">
                      ·
                    </span>
                    <span>
                      {t.sessionsMonitor.lastActiveLabel}: {formatRelative(record.lastActiveAt)}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {record.status === 'active' && (
                      <button
                        type="button"
                        disabled={busyId === record.id}
                        onClick={() => handleMarkSignedOut(record)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#EEF5FC] text-[#1F3A70] hover:bg-[#DCEBFA] text-xs font-extrabold transition-colors cursor-pointer disabled:opacity-50"
                      >
                        <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                        {t.sessionsMonitor.endSessionBtn}
                      </button>
                    )}
                    <button
                      type="button"
                      disabled={busyId === record.id}
                      onClick={() => handleDeleteLog(record.id)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#FEE4E2] text-[#B42318] hover:bg-[#FECDCA] text-xs font-extrabold transition-colors cursor-pointer disabled:opacity-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      {t.sessionsMonitor.deleteLogBtn}
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
