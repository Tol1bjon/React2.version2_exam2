import { useState } from 'react'
import { ArrowRight, CircleDollarSign, Languages, LogIn } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

const languages = [
  { code: 'en', label: 'EN' },
  { code: 'ru', label: 'RU' },
  { code: 'tj', label: 'TJ' },
] as const

export default function Section1() {
  const [languageMenuOpen, setLanguageMenuOpen] = useState(false)
  const { t, i18n } = useTranslation()
  const activeLanguage = languages.find(
    (language) => language.code === i18n.resolvedLanguage,
  )?.label ?? 'EN'

  return (
    <main className="relative isolate flex min-h-screen flex-col overflow-hidden bg-[#070a10] text-white">
      <div aria-hidden="true" className="landing-grid pointer-events-none absolute inset-0 -z-10" />
      <div aria-hidden="true" className="landing-glow landing-glow-blue pointer-events-none absolute -right-36 -top-56 -z-10 size-[600px] rounded-full" />
      <div aria-hidden="true" className="landing-glow landing-glow-gold pointer-events-none absolute -bottom-[440px] left-1/2 -z-10 size-[620px] -translate-x-1/2 rounded-full" />

      <header className="landing-enter mx-auto flex w-full max-w-[1440px] items-center justify-between px-5 py-5 sm:px-8 lg:px-12">
        <Link to="/" aria-label={t('landing.home')} className="group flex items-center gap-3">
          <span className="flex size-11 items-center justify-center rounded-full bg-white text-[#101722] transition-transform duration-300 group-hover:rotate-[-8deg] group-hover:scale-105">
            <CircleDollarSign aria-hidden="true" className="size-6" />
          </span>
          <span className="text-xl font-bold tracking-tight sm:text-2xl">Adl 5:8</span>
        </Link>

        <nav aria-label={t('landing.mainNavigation')} className="flex items-center gap-2 sm:gap-4">
          <div className="relative">
            <button
              type="button"
              aria-label={t('header.chooseLanguage')}
              aria-expanded={languageMenuOpen}
              onClick={() => setLanguageMenuOpen((open) => !open)}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg px-2 text-sm font-medium text-[#c5ccd7] transition-colors hover:bg-white/[0.06] hover:text-white"
            >
              <Languages aria-hidden="true" className="size-[18px]" />
              <span>{activeLanguage}</span>
            </button>
            {languageMenuOpen && (
              <>
                <button
                  type="button"
                  aria-label={t('landing.closeLanguageMenu')}
                  className="fixed inset-0 z-30 cursor-default"
                  onClick={() => setLanguageMenuOpen(false)}
                />
                <div
                  role="menu"
                  aria-label={t('header.chooseLanguage')}
                  className="absolute right-0 top-[calc(100%+8px)] z-40 w-28 overflow-hidden rounded-xl border border-white/[0.08] bg-[#2b303c] p-1.5 shadow-[0_16px_40px_rgba(0,0,0,0.4)]"
                >
                  {languages.map((language) => (
                    <button
                      key={language.code}
                      type="button"
                      role="menuitemradio"
                      aria-checked={i18n.resolvedLanguage === language.code}
                      onClick={() => {
                        void i18n.changeLanguage(language.code)
                        setLanguageMenuOpen(false)
                      }}
                      className={`flex h-10 w-full items-center rounded-lg px-3 text-left text-sm font-medium transition-colors ${
                        i18n.resolvedLanguage === language.code
                          ? 'bg-[#35435b] text-[#6d9cff]'
                          : 'text-[#c5ccd7] hover:bg-white/[0.06] hover:text-white'
                      }`}
                    >
                      {language.label}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          <Link
            to="/register"
            className="hidden rounded-lg px-2 py-2 text-sm font-semibold text-[#c5ccd7] transition-colors hover:text-white sm:inline-flex"
          >
            {t('landing.signUp')}
          </Link>
          <Link
            to="/login"
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-white/[0.12] bg-white/[0.035] px-3 text-sm font-semibold transition-all duration-200 hover:border-white/25 hover:bg-white/[0.08] sm:px-5"
          >
            <LogIn aria-hidden="true" className="size-4" />
            {t('landing.login')}
          </Link>
        </nav>
      </header>

      <section className="flex flex-1 items-center justify-center px-5 pb-20 pt-14 text-center sm:px-8 sm:pb-24 sm:pt-20">
        <div className="w-full max-w-[900px]">
          <div className="landing-enter landing-delay-1 mx-auto inline-flex items-center gap-2 rounded-full border border-[#31538f]/50 bg-[#101a2b]/75 px-4 py-2 text-[11px] font-bold tracking-[0.11em] text-[#c4cbd7] sm:text-xs">
            <span className="size-1.5 animate-pulse rounded-full bg-[#4d85ff]" />
            {t('landing.badge')}
          </div>

          <h1 className="landing-enter landing-delay-2 mt-9 text-[clamp(2.75rem,8vw,5.75rem)] font-extrabold leading-[0.99] tracking-[-0.065em]">
            <span className="block">{t('landing.titleFirst')}</span>
            <span className="landing-title-gradient mt-2 block">{t('landing.titleSecond')}</span>
          </h1>

          <p className="landing-enter landing-delay-3 mx-auto mt-8 max-w-[700px] text-base leading-7 text-[#98a2b2] sm:text-lg sm:leading-8">
            {t('landing.description')}
          </p>

          <div className="landing-enter landing-delay-4 mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to="/login"
              className="group inline-flex min-h-[58px] items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#4c80ff] to-[#3162e6] px-7 text-base font-bold text-white shadow-[0_10px_35px_rgba(54,107,240,0.32)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_42px_rgba(54,107,240,0.45)]"
            >
              {t('landing.getStarted')}
              <ArrowRight aria-hidden="true" className="size-5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link
              to="/register"
              className="inline-flex min-h-[54px] items-center justify-center rounded-xl px-5 text-base font-semibold text-[#aeb7c5] transition-colors hover:text-white"
            >
              {t('landing.createAccount')}
            </Link>
          </div>

          <ul className="landing-enter landing-delay-5 mt-10 flex flex-wrap items-center justify-center gap-2.5">
            {(['offlineFirst', 'multiLanguage', 'realTimeSync', 'secure'] as const).map((feature) => (
              <li
                key={feature}
                className="rounded-lg border border-white/[0.08] bg-white/[0.025] px-3.5 py-2 text-xs font-medium text-[#8792a2] transition-all duration-200 hover:border-[#4c80ff]/40 hover:bg-[#4c80ff]/[0.07] hover:text-[#cdd8ed]"
              >
                {t(`landing.features.${feature}`)}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  )
}
