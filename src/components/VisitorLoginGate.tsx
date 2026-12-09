import { FormEvent, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Mail, User } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useUserSession } from '../context/UserSessionContext';
import { MASCOT_IMAGES } from '../data/careToonData';
import {
  MAX_SENDER_EMAIL_LENGTH,
  MAX_SENDER_NAME_LENGTH,
  SENDER_EMAIL_PATTERN,
} from '../firebase';
import { LanguageSwitcher } from './LanguageSwitcher';
import { MascotImage } from './MascotImage';

export function VisitorLoginGate() {
  const { t } = useLanguage();
  const { loginVisitor } = useUserSession();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [nameError, setNameError] = useState(false);
  const [emailError, setEmailError] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();

    const isNameValid = cleanName.length >= 1 && cleanName.length <= MAX_SENDER_NAME_LENGTH;
    const isEmailValid =
      cleanEmail.length >= 3 &&
      cleanEmail.length <= MAX_SENDER_EMAIL_LENGTH &&
      SENDER_EMAIL_PATTERN.test(cleanEmail);

    setNameError(!isNameValid);
    setEmailError(!isEmailValid);

    if (!isNameValid || !isEmailValid) {
      return;
    }

    loginVisitor(cleanName, cleanEmail);
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-gradient-to-b from-[#DCEBFA]/70 via-[#F7FAFD] to-[#F7FAFD] text-[#1F3A70] px-4 py-6 sm:px-6 sm:py-10">
      {/* Compact Top Bar */}
      <header className="max-w-4xl w-full mx-auto flex items-center justify-between gap-4">
        <span className="font-display text-2xl font-extrabold tracking-tight text-[#1F3A70]">
          Care-Toon
        </span>
        <LanguageSwitcher />
      </header>

      {/* Main Login Card */}
      <main className="flex-1 flex items-center justify-center py-8">
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-4xl rounded-3xl bg-white border border-[#C6DCF5] shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-12"
        >
          {/* Mascot & Friendly Welcome Panel */}
          <div className="md:col-span-5 bg-[#DCEBFA]/70 p-7 sm:p-9 flex flex-col items-center justify-center text-center border-b md:border-b-0 md:border-r border-[#C6DCF5]">
            <div className="w-40 h-40 sm:w-44 sm:h-44 rounded-3xl overflow-hidden bg-white border border-[#B8D1EE] shadow-sm mb-5">
              <MascotImage
                src={MASCOT_IMAGES.heroWaving}
                alt={t.hero.mascotAlt}
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#2F5FB3] mb-1.5">
              {t.login.kicker}
            </span>
            <h1
              className="font-display text-2xl font-extrabold text-[#1F3A70] leading-snug mb-2"
              style={{ textWrap: 'balance' }}
            >
              {t.login.welcomeTitle}
            </h1>
            <p className="text-sm text-[#2C4470] leading-relaxed">{t.login.welcomeDesc}</p>
          </div>

          {/* Name & Email Entry Form */}
          <div className="md:col-span-7 p-7 sm:p-10 flex flex-col justify-center">
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#1F3A70] mb-1.5">
              {t.login.formTitle}
            </h2>
            <p className="text-sm text-[#4B638C] mb-6 leading-relaxed">{t.login.formSubtitle}</p>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label
                  htmlFor="visitor-name-input"
                  className="block text-sm font-bold text-[#1F3A70] mb-1.5"
                >
                  {t.login.nameLabel}
                </label>
                <div className="relative">
                  <User
                    className="h-4 w-4 text-[#5F78A0] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="visitor-name-input"
                    type="text"
                    autoComplete="name"
                    required
                    maxLength={MAX_SENDER_NAME_LENGTH}
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (nameError) setNameError(false);
                    }}
                    placeholder={t.login.namePlaceholder}
                    className={`w-full rounded-xl bg-[#F7FAFD] border pl-10 pr-4 py-3 text-base text-[#1F3A70] placeholder:text-[#5F78A0] focus:border-[#2F5FB3] transition-colors ${
                      nameError ? 'border-[#B42318]' : 'border-[#B8D1EE]'
                    }`}
                  />
                </div>
                {nameError && (
                  <p role="alert" className="mt-1.5 text-xs font-semibold text-[#B42318]">
                    {t.login.invalidName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="visitor-email-input"
                  className="block text-sm font-bold text-[#1F3A70] mb-1.5"
                >
                  {t.login.emailLabel}
                </label>
                <div className="relative">
                  <Mail
                    className="h-4 w-4 text-[#5F78A0] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="visitor-email-input"
                    type="email"
                    autoComplete="email"
                    required
                    maxLength={MAX_SENDER_EMAIL_LENGTH}
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (emailError) setEmailError(false);
                    }}
                    placeholder={t.login.emailPlaceholder}
                    className={`w-full rounded-xl bg-[#F7FAFD] border pl-10 pr-4 py-3 text-base text-[#1F3A70] placeholder:text-[#5F78A0] focus:border-[#2F5FB3] transition-colors ${
                      emailError ? 'border-[#B42318]' : 'border-[#B8D1EE]'
                    }`}
                  />
                </div>
                {emailError && (
                  <p role="alert" className="mt-1.5 text-xs font-semibold text-[#B42318]">
                    {t.login.invalidEmail}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full mt-2 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#FFC93C] text-[#1F3A70] font-extrabold text-base hover:bg-[#FFD35C] transition-colors shadow-sm cursor-pointer"
              >
                <span>{t.login.submitBtn}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          </div>
        </motion.div>
      </main>

      <footer className="max-w-4xl w-full mx-auto text-center text-xs text-[#4B638C]">
        {t.login.footerNote}
      </footer>
    </div>
  );
}
