import { FormEvent, useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import {
  ArrowUp,
  Inbox,
  Instagram,
  Mail,
  Smile,
  User,
  Users,
  Youtube,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useUserSession } from '../context/UserSessionContext';
import { MASCOT_IMAGES } from '../data/careToonData';
import {
  db,
  handleFirestoreError,
  MAX_SENDER_EMAIL_LENGTH,
  MAX_SENDER_NAME_LENGTH,
  MAX_SUGGESTION_LENGTH,
  OperationType,
} from '../firebase';
import { LanguageSwitcher } from './LanguageSwitcher';
import { MascotImage } from './MascotImage';

function SuggestionBoxIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M9 3h6v5H9z" />
      <path d="M5 10l2-2h2" />
      <path d="M15 8h2l2 2" />
      <path d="M7 11h10" />
      <rect x="4" y="10" width="16" height="11" rx="2" />
    </svg>
  );
}

export function SubscribeAndFooter() {
  const { t, lang } = useLanguage();
  const { visitor, logoutVisitor, isAdmin, isVisitorAdminEmail, openAdminModal } = useUserSession();
  const [feedback, setFeedback] = useState('');
  const [hasValidationError, setHasValidationError] = useState(false);
  const [hasSubmitError, setHasSubmitError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleFeedbackSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = feedback.trim();
    if (!trimmed) {
      setHasValidationError(true);
      setHasSubmitError(false);
      return;
    }

    if (!visitor) {
      logoutVisitor();
      return;
    }

    setHasValidationError(false);
    setHasSubmitError(false);
    setIsSubmitting(true);

    try {
      await addDoc(collection(db, 'suggestions'), {
        senderName: visitor.name.trim().slice(0, MAX_SENDER_NAME_LENGTH),
        senderEmail: visitor.email.trim().toLowerCase().slice(0, MAX_SENDER_EMAIL_LENGTH),
        message: trimmed.slice(0, MAX_SUGGESTION_LENGTH),
        language: lang,
        status: 'new',
        createdAt: serverTimestamp(),
      });
      setIsSubmitted(true);
      setFeedback('');
    } catch (error) {
      setHasSubmitError(true);
      try {
        handleFirestoreError(error, OperationType.CREATE, 'suggestions');
      } catch {
        // Logged structured FirestoreErrorInfo while preserving inline UI error feedback
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const copyrightText = t.footer.copyright.replace(
    '{year}',
    String(new Date().getFullYear())
  );

  return (
    <>
      {/* Suggestion Box / Feedback Section */}
      <section className="py-20 sm:py-24 bg-[#F7FAFD]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-3xl bg-[#DCEBFA]/70 border border-[#C6DCF5] p-8 sm:p-12 text-center shadow-sm"
          >
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFC93C] text-[#1F3A70] mb-4 shadow-xs">
              {isSubmitted ? (
                <Smile className="h-6 w-6" aria-hidden="true" />
              ) : (
                <SuggestionBoxIcon className="h-6 w-6" />
              )}
            </div>

            {isSubmitted ? (
              <div role="status" className="max-w-lg mx-auto">
                <h2
                  className="font-display text-2xl sm:text-3xl font-extrabold text-[#1F3A70] tracking-tight mb-2.5"
                  style={{ textWrap: 'balance' }}
                >
                  {t.subscribe.successTitle}
                </h2>
                <p className="text-base text-[#2C4470] max-w-xl mx-auto mb-8 leading-relaxed">
                  {t.subscribe.successDesc}
                </p>
                <button
                  type="button"
                  onClick={() => setIsSubmitted(false)}
                  className="w-full sm:w-auto sm:min-w-[200px] px-8 py-3.5 rounded-2xl bg-[#FFC93C] text-[#1F3A70] font-extrabold text-base hover:bg-[#FFD35C] transition-colors shadow-sm cursor-pointer"
                >
                  {t.subscribe.closeButton}
                </button>
              </div>
            ) : (
              <>
                <h2
                  className="font-display text-2xl sm:text-3xl font-extrabold text-[#1F3A70] tracking-tight mb-2.5"
                  style={{ textWrap: 'balance' }}
                >
                  {t.subscribe.title}
                </h2>
                <p className="text-base text-[#2C4470] max-w-xl mx-auto mb-8 leading-relaxed">
                  {t.subscribe.subtitle}
                </p>

                <form
                  onSubmit={handleFeedbackSubmit}
                  noValidate
                  className="max-w-lg mx-auto space-y-3"
                >
                  {visitor && (
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#F7FAFD]/90 border border-[#C6DCF5] px-3.5 py-2 text-xs text-[#2C4470]">
                      <span className="inline-flex items-center gap-1.5 font-semibold truncate">
                        <User className="h-3.5 w-3.5 text-[#2F5FB3] shrink-0" aria-hidden="true" />
                        <span className="truncate">
                          {t.subscribe.sendingAs
                            .replace('{name}', visitor.name)
                            .replace('{email}', visitor.email)}
                        </span>
                      </span>
                      <button
                        type="button"
                        onClick={logoutVisitor}
                        className="font-extrabold text-[#2F5FB3] hover:text-[#1F3A70] underline underline-offset-2 cursor-pointer shrink-0"
                      >
                        {t.subscribe.switchUserBtn}
                      </button>
                    </div>
                  )}

                  <div className="flex flex-col gap-3">
                    <label htmlFor="suggestion-box-input" className="sr-only">
                      {t.subscribe.inputLabel}
                    </label>
                    <textarea
                      id="suggestion-box-input"
                      rows={3}
                      maxLength={MAX_SUGGESTION_LENGTH}
                      value={feedback}
                      onChange={(e) => {
                        setFeedback(e.target.value);
                        if (hasValidationError) setHasValidationError(false);
                        if (hasSubmitError) setHasSubmitError(false);
                      }}
                      placeholder={t.subscribe.placeholder}
                      className="w-full rounded-2xl bg-[#F7FAFD] border border-[#B8D1EE] px-4 py-3.5 text-base text-[#1F3A70] placeholder:text-[#5F78A0] focus:border-[#2F5FB3] resize-none"
                    />
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full px-6 py-3.5 rounded-2xl bg-[#FFC93C] text-[#1F3A70] font-extrabold text-base hover:bg-[#FFD35C] transition-colors shadow-sm cursor-pointer whitespace-nowrap disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? t.subscribe.sendingButton : t.subscribe.button}
                    </button>
                  </div>

                  {hasValidationError && (
                    <p role="alert" className="text-sm font-semibold text-[#B42318] text-left px-1">
                      {t.subscribe.emptyError}
                    </p>
                  )}

                  {hasSubmitError && (
                    <p role="alert" className="text-sm font-semibold text-[#B42318] text-left px-1">
                      {t.subscribe.submitError}
                    </p>
                  )}
                </form>
              </>
            )}
          </motion.div>
        </div>
      </section>

      {/* Deep Navy Contact & Footer */}
      <footer id="contact" className="bg-[#1F3A70] text-[#F7FAFD] pt-16 pb-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/15 items-center"
          >
            {/* Brand & Socials */}
            <div className="md:col-span-5 space-y-4">
              <span className="font-display text-3xl font-extrabold tracking-tight text-white block">
                Care-Toon
              </span>
              <p className="text-sm sm:text-base text-[#DCEBFA] leading-relaxed max-w-md">
                {t.footer.description}
              </p>

              <div className="pt-1">
                <LanguageSwitcher variant="dark" />
              </div>

              <div className="flex items-center gap-3 pt-1">
                <a
                  href="https://youtube.com/@medrecprojectteam?si=W0NVrZMlnVdal93a"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t.footer.youtubeLabel}
                  className="h-10 w-10 rounded-xl bg-white/10 hover:bg-[#FFC93C] hover:text-[#1F3A70] flex items-center justify-center transition-colors"
                >
                  <Youtube className="h-5 w-5" aria-hidden="true" />
                </a>
                <a
                  href="https://www.instagram.com/medrec.project?fqnt=MXNzc3BoNndyazI0NQ=="
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t.footer.instagramLabel}
                  className="h-10 w-10 rounded-xl bg-white/10 hover:bg-[#FFC93C] hover:text-[#1F3A70] flex items-center justify-center transition-colors"
                >
                  <Instagram className="h-5 w-5" aria-hidden="true" />
                </a>
                <a
                  href="mailto:medrec.projectteam@gmail.com"
                  aria-label={t.footer.emailLabel}
                  className="h-10 w-10 rounded-xl bg-white/10 hover:bg-[#FFC93C] hover:text-[#1F3A70] flex items-center justify-center transition-colors"
                >
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Information Desk / Meja Informasi */}
            <div className="md:col-span-4 space-y-3.5 text-sm text-[#DCEBFA]">
              <h3 className="font-display text-lg font-extrabold text-white mb-2">
                {t.footer.deskTitle}
              </h3>

              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-[#FFC93C] shrink-0" aria-hidden="true" />
                <a
                  href="mailto:medrec.projectteam@gmail.com"
                  className="hover:text-white transition-colors"
                >
                  medrec.projectteam@gmail.com
                </a>
              </div>

              <a
                href="https://youtube.com/@medrecprojectteam?si=W0NVrZMlnVdal93a"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 hover:text-white transition-colors"
              >
                <Youtube className="h-5 w-5 text-[#FFC93C] shrink-0" aria-hidden="true" />
                <span>MedRec Project Team</span>
              </a>

              <a
                href="https://www.instagram.com/medrec.project?fqnt=MXNzc3BoNndyazI0NQ=="
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 hover:text-white transition-colors"
              >
                <Instagram className="h-5 w-5 text-[#FFC93C] shrink-0" aria-hidden="true" />
                <span>@medrec.project</span>
              </a>
            </div>

            {/* Small Waving Goodbye Mascot */}
            <div className="md:col-span-3 flex flex-col items-center md:items-end text-center md:text-right">
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
                className="w-36 h-36 rounded-3xl overflow-hidden bg-[#1F3A70] border border-white/20 shadow-md mb-2.5"
              >
                <MascotImage
                  src={MASCOT_IMAGES.footerGoodbye}
                  alt={t.footer.mascotAlt}
                  className="w-full h-full object-cover"
                  fallbackBg="bg-[#2F5FB3]"
                />
              </motion.div>
              <p className="text-xs font-semibold text-[#BFE8D6]">{t.footer.goodbyeNote}</p>
            </div>
          </motion.div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#DCEBFA]/80">
            <p>{copyrightText}</p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a href="#administration-flow" className="hover:text-white transition-colors">
                {t.footer.linkAdmin}
              </a>
              <a href="#jkn-registration" className="hover:text-white transition-colors">
                {t.footer.linkJkn}
              </a>
              <a href="#safety-k3" className="hover:text-white transition-colors">
                {t.footer.linkSafety}
              </a>
            </div>
          </div>

          {(isAdmin || isVisitorAdminEmail) && (
            <div className="pt-5 flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={() => openAdminModal('suggestions')}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs text-[#DCEBFA]/90 hover:text-white font-semibold transition-colors cursor-pointer"
              >
                <Inbox className="h-3.5 w-3.5 text-[#FFC93C]" aria-hidden="true" />
                {t.subscribe.teamInboxButton}
              </button>
              <button
                type="button"
                onClick={() => openAdminModal('sessions')}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs text-[#DCEBFA]/90 hover:text-white font-semibold transition-colors cursor-pointer"
              >
                <Users className="h-3.5 w-3.5 text-[#FFC93C]" aria-hidden="true" />
                {t.inbox.sessionsTab}
              </button>
            </div>
          )}
        </div>
      </footer>

      {/* Back-to-Top Floating Button */}
      {showBackToTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label={t.footer.backToTop}
          className="fixed bottom-5 right-5 z-40 h-12 w-12 rounded-2xl bg-[#FFC93C] text-[#1F3A70] shadow-lg border border-[#E5B024] flex items-center justify-center hover:bg-[#FFD35C] hover:-translate-y-0.5 transition-all cursor-pointer"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      )}
    </>
  );
}
