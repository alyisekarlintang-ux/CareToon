import { useEffect, useRef, useState } from 'react';
import { Inbox, LogOut, Mail, ShieldCheck, Users, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useLearningProgress } from '../context/LearningProgressContext';
import {
  canOfferRedirectSignIn,
  formatAdminAuthError,
  useUserSession,
} from '../context/UserSessionContext';
import { LinearProgressBar } from './LinearProgressBar';

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'U';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function UserProfileMenu() {
  const { t } = useLanguage();
  const {
    visitor,
    logoutVisitor,
    isAdmin,
    isVisitorAdminEmail,
    isSigningInAdmin,
    lastAuthError,
    signInAdmin,
    signInAdminWithRedirect,
    clearAuthError,
    signOutAdmin,
    openAdminModal,
  } = useUserSession();
  const { adminStats, jknStats, k3Stats } = useLearningProgress();
  const [isOpen, setIsOpen] = useState(false);
  const [localErrorMsg, setLocalErrorMsg] = useState('');
  const [showRedirectFallback, setShowRedirectFallback] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  if (!visitor) return null;

  const initials = getInitials(visitor.name);
  const totalCompleted = adminStats.completed + jknStats.completed + k3Stats.completed;
  const totalItems = Math.max(1, adminStats.total + jknStats.total + k3Stats.total);
  const overallPercent = Math.round((totalCompleted / totalItems) * 100);
  const overallComplete = totalCompleted >= totalItems;

  const ringRadius = 19;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - overallPercent / 100);

  const modules = [
    { id: 'admin', title: t.nav.admin, stats: adminStats },
    { id: 'jkn', title: t.nav.jkn, stats: jknStats },
    { id: 'k3', title: t.nav.safety, stats: k3Stats },
  ];

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        aria-label={t.profile.buttonLabel.replace('{name}', visitor.name)}
        title={`${visitor.name} · ${overallPercent}%`}
        className="relative h-11 w-11 rounded-full flex items-center justify-center cursor-pointer transition-transform hover:scale-105 focus-visible:outline-3 focus-visible:outline-[#FFC93C]"
      >
        {/* Outer Circular Progress Ring */}
        <svg
          viewBox="0 0 44 44"
          className="absolute inset-0 h-full w-full -rotate-90 pointer-events-none"
          aria-hidden="true"
        >
          <circle
            cx="22"
            cy="22"
            r={ringRadius}
            fill="none"
            stroke="#DCEBFA"
            strokeWidth="3"
          />
          <circle
            cx="22"
            cy="22"
            r={ringRadius}
            fill="none"
            stroke={overallComplete ? '#1B6E54' : '#FFC93C'}
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={ringCircumference}
            strokeDashoffset={ringOffset}
            className="transition-all duration-300 ease-out"
          />
        </svg>

        {/* Inner User Circle */}
        <span className="h-8.5 w-8.5 rounded-full bg-[#2F5FB3] text-white font-display text-xs font-extrabold tracking-tight flex items-center justify-center shadow-xs">
          {initials}
        </span>
      </button>

      {isOpen && (
        <div
          role="dialog"
          aria-label={t.profile.title}
          className="fixed sm:absolute right-4 sm:right-0 top-[4.25rem] sm:top-full sm:mt-2.5 w-[min(21rem,calc(100vw-2rem))] max-h-[calc(100vh-5.5rem)] overflow-y-auto rounded-2xl bg-white border border-[#C6DCF5] shadow-xl p-5 z-50 text-left text-[#1F3A70]"
        >
          {/* Identity Header */}
          <div className="flex items-start justify-between gap-3 pb-4 border-b border-[#DCEBFA]">
            <div className="flex items-center gap-3 min-w-0">
              <div className="h-11 w-11 rounded-full bg-[#2F5FB3] border-2 border-[#FFC93C] text-white font-display text-sm font-extrabold flex items-center justify-center shrink-0">
                {initials}
              </div>
              <div className="min-w-0">
                <p className="font-display text-base font-extrabold text-[#1F3A70] truncate">
                  {visitor.name}
                </p>
                <p className="flex items-center gap-1.5 text-xs text-[#4B638C] font-medium truncate mt-0.5">
                  <Mail className="h-3.5 w-3.5 text-[#5F78A0] shrink-0" aria-hidden="true" />
                  <span className="truncate">{visitor.email}</span>
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label={t.profile.closeLabel}
              className="h-8 w-8 rounded-lg text-[#4B638C] hover:bg-[#DCEBFA]/70 hover:text-[#1F3A70] flex items-center justify-center transition-colors shrink-0 cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Learning Progress Overview */}
          <div className="py-4 space-y-4">
            <LinearProgressBar
              label={t.profile.overallProgress}
              completed={totalCompleted}
              total={totalItems}
              percent={overallPercent}
              isComplete={overallComplete}
              completedText={t.profile.allComplete}
              countText={t.progress.countLabel
                .replace('{done}', String(totalCompleted))
                .replace('{total}', String(totalItems))}
            />

            <div className="pt-2 border-t border-[#EBF2FB] space-y-3">
              <p className="text-xs font-extrabold text-[#4B638C] tracking-wide">
                {t.profile.moduleBreakdownTitle}
              </p>
              {modules.map((mod) => (
                <LinearProgressBar
                  key={mod.id}
                  label={mod.title}
                  completed={mod.stats.completed}
                  total={mod.stats.total}
                  percent={mod.stats.percent}
                  isComplete={mod.stats.isComplete}
                  completedText={mod.title}
                  countText={t.progress.countLabel
                    .replace('{done}', String(mod.stats.completed))
                    .replace('{total}', String(mod.stats.total))}
                  compact
                />
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="pt-3 border-t border-[#DCEBFA] space-y-2">
            {isAdmin && (
              <div className="flex items-center justify-between gap-2 rounded-xl bg-[#BFE8D6]/50 border border-[#96D7BA] px-3 py-2 text-xs font-extrabold text-[#14533D]">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  {t.profile.adminBadge}
                </span>
                <button
                  type="button"
                  onClick={async () => {
                    setLocalErrorMsg('');
                    setShowRedirectFallback(false);
                    clearAuthError();
                    await signOutAdmin();
                  }}
                  className="underline underline-offset-2 hover:text-[#0E3D2E] cursor-pointer"
                >
                  {t.profile.exitAdminBtn}
                </button>
              </div>
            )}

            {!isAdmin && isVisitorAdminEmail && (
              <div className="space-y-2">
                <button
                  type="button"
                  disabled={isSigningInAdmin}
                  onClick={async () => {
                    setLocalErrorMsg('');
                    setShowRedirectFallback(false);
                    const result = await signInAdmin();
                    if (!result.ok) {
                      setLocalErrorMsg(formatAdminAuthError(result, t));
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
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#FFC93C] hover:bg-[#FFD35C] text-xs font-extrabold text-[#1F3A70] transition-colors cursor-pointer disabled:opacity-60"
                >
                  <ShieldCheck className="h-3.5 w-3.5 text-[#1F3A70]" aria-hidden="true" />
                  <span>{isSigningInAdmin ? t.inbox.verifyingBtn : t.profile.verifyAdminBtn}</span>
                </button>
                {(localErrorMsg || (lastAuthError && !lastAuthError.ok)) && (
                  <p role="alert" className="text-[11px] font-semibold text-[#B42318] leading-snug">
                    {localErrorMsg || formatAdminAuthError(lastAuthError, t)}
                  </p>
                )}
                {showRedirectFallback && (
                  <button
                    type="button"
                    disabled={isSigningInAdmin}
                    onClick={() => void signInAdminWithRedirect()}
                    className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-[#EEF5FC] hover:bg-[#DCEBFA] text-[11px] font-extrabold text-[#2F5FB3] transition-colors cursor-pointer disabled:opacity-60"
                  >
                    {t.inbox.redirectFallbackBtn}
                  </button>
                )}
              </div>
            )}

            {(isAdmin || isVisitorAdminEmail) && (
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    openAdminModal('suggestions');
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#EEF5FC] hover:bg-[#DCEBFA] text-xs font-extrabold text-[#1F3A70] transition-colors cursor-pointer"
                >
                  <Inbox className="h-3.5 w-3.5 text-[#2F5FB3]" aria-hidden="true" />
                  <span>{t.subscribe.teamInboxButton}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    openAdminModal('sessions');
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#EEF5FC] hover:bg-[#DCEBFA] text-xs font-extrabold text-[#1F3A70] transition-colors cursor-pointer"
                >
                  <Users className="h-3.5 w-3.5 text-[#2F5FB3]" aria-hidden="true" />
                  <span>{t.profile.openMonitorBtn}</span>
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={() => {
                setIsOpen(false);
                logoutVisitor();
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#DCEBFA]/70 hover:bg-[#C6DCF5] text-xs font-extrabold text-[#1F3A70] transition-colors cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5 text-[#2F5FB3]" aria-hidden="true" />
              <span>{t.profile.switchAccountBtn}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
