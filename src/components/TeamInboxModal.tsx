import { useEffect, useState } from 'react';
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
  Check,
  Inbox,
  LogIn,
  LogOut,
  Mail,
  Trash2,
  User as UserIcon,
  Users,
  X,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  AdminModalTab,
  canOfferRedirectSignIn,
  formatAdminAuthError,
  useUserSession,
} from '../context/UserSessionContext';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { ActiveSessionsPanel } from './ActiveSessionsPanel';

interface SuggestionItem {
  id: string;
  senderName: string;
  senderEmail: string;
  message: string;
  language: 'id' | 'en';
  status: 'new' | 'reviewed';
  createdAt?: Timestamp | null;
}

export function TeamInboxModal() {
  const { t, lang } = useLanguage();
  const {
    adminUser: user,
    adminEmail,
    isAuthReady,
    isAdmin: isAuthorizedAdmin,
    isVisitorAdminEmail,
    isSigningInAdmin,
    lastAuthError,
    signInAdmin,
    signInAdminWithRedirect,
    clearAuthError,
    signOutAdmin,
    adminModalTab,
    closeAdminModal,
  } = useUserSession();

  const isOpen = adminModalTab !== null && (isAuthorizedAdmin || isVisitorAdminEmail);
  const [activeTab, setActiveTab] = useState<AdminModalTab>(adminModalTab ?? 'suggestions');
  const [authErrorMsg, setAuthErrorMsg] = useState('');
  const [showRedirectFallback, setShowRedirectFallback] = useState(false);
  const [inboxPermissionError, setInboxPermissionError] = useState(false);
  const [suggestions, setSuggestions] = useState<SuggestionItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [filter, setFilter] = useState<'all' | 'new' | 'reviewed'>('all');
  const [busyId, setBusyId] = useState<string | null>(null);

  useEffect(() => {
    if (adminModalTab) {
      setActiveTab(adminModalTab);
    }
  }, [adminModalTab]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeAdminModal();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, closeAdminModal]);

  useEffect(() => {
    if (!isOpen || activeTab !== 'suggestions' || !isAuthReady || !isAuthorizedAdmin) {
      setSuggestions([]);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setInboxPermissionError(false);
    const suggestionsQuery = query(
      collection(db, 'suggestions'),
      orderBy('createdAt', 'desc'),
      limit(200)
    );

    const unsubscribe = onSnapshot(
      suggestionsQuery,
      (snapshot) => {
        const items: SuggestionItem[] = snapshot.docs.map((docSnap) => {
          const data = docSnap.data();
          return {
            id: docSnap.id,
            senderName: typeof data.senderName === 'string' ? data.senderName : '',
            senderEmail: typeof data.senderEmail === 'string' ? data.senderEmail : '',
            message: typeof data.message === 'string' ? data.message : '',
            language: data.language === 'en' ? 'en' : 'id',
            status: data.status === 'reviewed' ? 'reviewed' : 'new',
            createdAt: data.createdAt instanceof Timestamp ? data.createdAt : null,
          };
        });
        setSuggestions(items);
        setInboxPermissionError(false);
        setIsLoading(false);
      },
      (error) => {
        setIsLoading(false);
        setInboxPermissionError(true);
        try {
          handleFirestoreError(error, OperationType.LIST, 'suggestions');
        } catch {
          // Structured error logged while rendering clear inline permission banner
        }
      }
    );

    return () => unsubscribe();
  }, [isOpen, activeTab, isAuthReady, isAuthorizedAdmin]);

  if (!isOpen) return null;

  const handleSignIn = async () => {
    setAuthErrorMsg('');
    setShowRedirectFallback(false);
    const result = await signInAdmin();
    if (!result.ok) {
      setAuthErrorMsg(formatAdminAuthError(result, t));
      if (
        canOfferRedirectSignIn() &&
        (result.errorCode === 'auth/popup-blocked' ||
          result.errorCode === 'auth/popup-closed-by-user' ||
          result.errorCode === 'auth/cancelled-popup-request' ||
          result.errorCode === 'auth/operation-not-supported-in-this-environment')
      ) {
        setShowRedirectFallback(true);
      }
    }
  };

  const handleSignOut = async () => {
    setAuthErrorMsg('');
    setShowRedirectFallback(false);
    clearAuthError();
    setInboxPermissionError(false);
    await signOutAdmin();
    setSuggestions([]);
  };

  const handleMarkReviewed = async (id: string) => {
    setBusyId(id);
    const path = `suggestions/${id}`;
    try {
      await updateDoc(doc(db, 'suggestions', id), {
        status: 'reviewed',
        reviewedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (id: string) => {
    setBusyId(id);
    const path = `suggestions/${id}`;
    try {
      await deleteDoc(doc(db, 'suggestions', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    } finally {
      setBusyId(null);
    }
  };

  const filteredItems = suggestions.filter((item) => {
    if (filter === 'all') return true;
    return item.status === filter;
  });

  const formatTimestamp = (ts?: Timestamp | null) => {
    if (!ts) return '—';
    const date = ts.toDate();
    return date.toLocaleString(lang === 'id' ? 'id-ID' : 'en-US', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F2147]/65 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="team-inbox-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeAdminModal();
      }}
    >
      <div className="w-full max-w-2xl max-h-[88vh] flex flex-col rounded-3xl bg-[#F7FAFD] border border-[#C6DCF5] shadow-2xl overflow-hidden text-[#1F3A70]">
        {/* Header */}
        <div className="px-6 pt-5 pb-4 bg-[#1F3A70] text-white space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="h-10 w-10 rounded-xl bg-[#FFC93C] text-[#1F3A70] flex items-center justify-center shrink-0">
                {activeTab === 'sessions' ? (
                  <Users className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <Inbox className="h-5 w-5" aria-hidden="true" />
                )}
              </div>
              <div>
                <h2 id="team-inbox-title" className="font-display text-lg sm:text-xl font-extrabold">
                  {activeTab === 'sessions' ? t.inbox.sessionsTab : t.inbox.title}
                </h2>
                <p className="text-xs sm:text-sm text-[#DCEBFA] mt-0.5">
                  {activeTab === 'sessions' ? t.inbox.sessionsSubtitle : t.inbox.subtitle}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {user && (
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-white transition-colors cursor-pointer"
                >
                  <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                  {t.inbox.signOutBtn}
                </button>
              )}
              <button
                type="button"
                onClick={closeAdminModal}
                aria-label={t.inbox.closeLabel}
                className="h-9 w-9 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Segmented Mode Switcher: Suggestions vs Active Logins */}
          {isAuthorizedAdmin && (
            <div
              role="tablist"
              aria-label="Admin workspace tabs"
              className="inline-flex items-center gap-1 p-1 rounded-xl bg-white/10"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'suggestions'}
                onClick={() => setActiveTab('suggestions')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-extrabold transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === 'suggestions'
                    ? 'bg-[#FFC93C] text-[#1F3A70] shadow-xs'
                    : 'text-[#DCEBFA] hover:text-white'
                }`}
              >
                <Inbox className="h-3.5 w-3.5" aria-hidden="true" />
                {t.inbox.suggestionsTab}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'sessions'}
                onClick={() => setActiveTab('sessions')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-extrabold transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === 'sessions'
                    ? 'bg-[#FFC93C] text-[#1F3A70] shadow-xs'
                    : 'text-[#DCEBFA] hover:text-white'
                }`}
              >
                <Users className="h-3.5 w-3.5" aria-hidden="true" />
                {t.inbox.sessionsTab}
              </button>
            </div>
          )}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {!user ? (
            <div className="py-8 text-center max-w-md mx-auto">
              <h3 className="font-display text-xl font-extrabold text-[#1F3A70] mb-2">
                {t.inbox.signInTitle}
              </h3>
              <p className="text-sm text-[#2C4470] mb-6 leading-relaxed">{t.inbox.signInDesc}</p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  disabled={isSigningInAdmin}
                  onClick={handleSignIn}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-[#FFC93C] text-[#1F3A70] font-extrabold text-sm hover:bg-[#FFD35C] transition-colors shadow-sm cursor-pointer disabled:opacity-60"
                >
                  <LogIn className="h-4 w-4" aria-hidden="true" />
                  {isSigningInAdmin ? t.inbox.verifyingBtn : t.inbox.signInBtn}
                </button>
                {showRedirectFallback && (
                  <button
                    type="button"
                    disabled={isSigningInAdmin}
                    onClick={() => void signInAdminWithRedirect()}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-[#EEF5FC] text-[#2F5FB3] font-extrabold text-sm hover:bg-[#DCEBFA] transition-colors cursor-pointer disabled:opacity-60"
                  >
                    {t.inbox.redirectFallbackBtn}
                  </button>
                )}
              </div>
              {(authErrorMsg || (lastAuthError && !lastAuthError.ok)) && (
                <p role="alert" className="mt-4 text-xs font-semibold text-[#B42318] leading-relaxed">
                  {authErrorMsg || formatAdminAuthError(lastAuthError, t)}
                </p>
              )}
            </div>
          ) : !isAuthorizedAdmin ? (
            <div className="py-8 text-center max-w-md mx-auto">
              <h3 className="font-display text-xl font-extrabold text-[#1F3A70] mb-2">
                {t.inbox.unauthorizedTitle}
              </h3>
              <p className="text-sm text-[#2C4470] mb-6 leading-relaxed">
                {t.inbox.unauthorizedDesc.replace('{email}', adminEmail ?? '—')}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  disabled={isSigningInAdmin}
                  onClick={handleSignIn}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-[#FFC93C] text-[#1F3A70] font-extrabold text-sm hover:bg-[#FFD35C] transition-colors cursor-pointer disabled:opacity-60"
                >
                  <LogIn className="h-4 w-4" aria-hidden="true" />
                  {isSigningInAdmin ? t.inbox.verifyingBtn : t.inbox.switchGoogleBtn}
                </button>
                {showRedirectFallback && (
                  <button
                    type="button"
                    disabled={isSigningInAdmin}
                    onClick={() => void signInAdminWithRedirect()}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-[#EEF5FC] text-[#2F5FB3] font-extrabold text-sm hover:bg-[#DCEBFA] transition-colors cursor-pointer disabled:opacity-60"
                  >
                    {t.inbox.redirectFallbackBtn}
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-[#EEF5FC] text-[#1F3A70] font-bold text-sm hover:bg-[#DCEBFA] transition-colors cursor-pointer"
                >
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                  {t.inbox.signOutBtn}
                </button>
              </div>
              {(authErrorMsg || (lastAuthError && !lastAuthError.ok)) && (
                <p role="alert" className="mt-4 text-xs font-semibold text-[#B42318] leading-relaxed">
                  {authErrorMsg || formatAdminAuthError(lastAuthError, t)}
                </p>
              )}
            </div>
          ) : activeTab === 'sessions' ? (
            <ActiveSessionsPanel onSwitchGoogle={handleSignIn} />
          ) : (
            <div className="space-y-4">
              {/* Filter bar */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  {(['all', 'new', 'reviewed'] as const).map((tab) => {
                    const label =
                      tab === 'all'
                        ? t.inbox.filterAll
                        : tab === 'new'
                        ? t.inbox.filterNew
                        : t.inbox.filterReviewed;
                    const active = filter === tab;
                    return (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setFilter(tab)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#2F5FB3] text-white'
                            : 'bg-[#DCEBFA] text-[#1F3A70] hover:bg-[#C6DCF5]'
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
                <span className="text-xs font-bold text-[#4B638C] tabular-nums">
                  {filteredItems.length} / {suggestions.length}
                </span>
              </div>

              {inboxPermissionError ? (
                <div
                  role="alert"
                  className="py-8 px-5 text-center rounded-2xl bg-[#FEE4E2]/55 border border-[#FECDCA] space-y-4"
                >
                  <p className="text-sm font-semibold text-[#B42318]">
                    {t.inbox.permissionErrorWithEmail.replace('{email}', adminEmail ?? '—')}
                  </p>
                  <button
                    type="button"
                    disabled={isSigningInAdmin}
                    onClick={handleSignIn}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#FFC93C] text-[#1F3A70] font-extrabold text-xs hover:bg-[#FFD35C] transition-colors cursor-pointer disabled:opacity-60"
                  >
                    <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
                    {isSigningInAdmin ? t.inbox.verifyingBtn : t.inbox.switchGoogleBtn}
                  </button>
                </div>
              ) : isLoading ? (
                <p className="py-10 text-center text-sm font-semibold text-[#4B638C]">
                  {t.inbox.loadingList}
                </p>
              ) : filteredItems.length === 0 ? (
                <div className="py-10 text-center rounded-2xl bg-[#DCEBFA]/45 border border-[#D6E4F5]">
                  <p className="text-sm font-semibold text-[#4B638C]">{t.inbox.emptyList}</p>
                </div>
              ) : (
                <ul className="space-y-3">
                  {filteredItems.map((item) => (
                    <li
                      key={item.id}
                      className="rounded-2xl bg-white border border-[#D6E4F5] p-4 shadow-xs space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <div className="flex items-center gap-2">
                          <span
                            className={`px-2.5 py-1 rounded-lg font-extrabold ${
                              item.status === 'new'
                                ? 'bg-[#FFC93C] text-[#1F3A70]'
                                : 'bg-[#BFE8D6] text-[#14533D]'
                            }`}
                          >
                            {item.status === 'new' ? t.inbox.statusNew : t.inbox.statusReviewed}
                          </span>
                          <span className="px-2 py-1 rounded-lg bg-[#DCEBFA] text-[#1F3A70] font-bold uppercase">
                            {item.language}
                          </span>
                        </div>
                        <span className="text-[#5F78A0] font-medium tabular-nums">
                          {formatTimestamp(item.createdAt)}
                        </span>
                      </div>

                      <div className="rounded-xl bg-[#F7FAFD] border border-[#DCEBFA] px-3 py-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
                        <span className="inline-flex items-center gap-1.5 font-extrabold text-[#1F3A70]">
                          <UserIcon className="h-3.5 w-3.5 text-[#2F5FB3]" aria-hidden="true" />
                          {item.senderName || t.inbox.anonymousSender}
                        </span>
                        {item.senderEmail && (
                          <span className="inline-flex items-center gap-1.5 text-[#4B638C] font-semibold">
                            <Mail className="h-3.5 w-3.5 text-[#5F78A0]" aria-hidden="true" />
                            {item.senderEmail}
                          </span>
                        )}
                      </div>

                      <p className="text-sm sm:text-base text-[#1F3A70] whitespace-pre-wrap leading-relaxed">
                        {item.message}
                      </p>

                      <div className="flex items-center justify-end gap-2 pt-1">
                        {item.status === 'new' && (
                          <button
                            type="button"
                            disabled={busyId === item.id}
                            onClick={() => handleMarkReviewed(item.id)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#BFE8D6] text-[#14533D] hover:bg-[#A6DEC5] text-xs font-extrabold transition-colors cursor-pointer disabled:opacity-50"
                          >
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            {t.inbox.markReviewed}
                          </button>
                        )}
                        <button
                          type="button"
                          disabled={busyId === item.id}
                          onClick={() => handleDelete(item.id)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FEE4E2] text-[#B42318] hover:bg-[#FECDCA] text-xs font-extrabold transition-colors cursor-pointer disabled:opacity-50"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          {t.inbox.deleteItem}
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
