import { useEffect, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

const footerGroups = [
  {
    key: 'product',
    links: [
      { key: 'features', href: '#landing-features-title' },
      { key: 'dashboard', to: '/dashboard' },
      { key: 'analytics', href: '#landing-stats' },
      { key: 'contacts', to: '/contacts' },
    ],
  },
  {
    key: 'company',
    links: [
      { key: 'about' },
      { key: 'blog' },
      { key: 'careers' },
      { key: 'press' },
    ],
  },
  {
    key: 'support',
    links: [
      { key: 'documentation' },
      { key: 'helpCenter' },
      { key: 'contact' },
      { key: 'status' },
    ],
  },
] as const

export default function Section5() {
  const { t } = useTranslation()
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [copyrightYear] = useState(() => new Date().getFullYear())

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1 },
    )
    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  const footerLinkClass = 'text-[12px] text-[#788394] transition-colors hover:text-[#d5d9e0]'

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden px-5 pb-7 pt-10 text-white sm:px-8 sm:pt-14"
    >
      <div className={`landing-reveal mx-auto max-w-[810px] rounded-[22px] border border-[#31538f]/25 bg-[#0b1220]/80 px-6 py-10 text-center shadow-[0_20px_70px_rgba(0,0,0,0.12)] sm:px-10 sm:py-12 ${isVisible ? 'is-visible' : ''}`}>
        <h2 className="mx-auto max-w-[520px] text-3xl font-extrabold leading-tight tracking-[-0.045em] sm:text-[38px]">
          <span className="block text-white">{t('landing.finalCta.titleFirst')}</span>
          <span className="block text-[#858d96]">{t('landing.finalCta.titleSecond')}</span>
        </h2>
        <p className="mx-auto mt-5 max-w-[410px] text-[13px] leading-6 text-[#788394]">
          {t('landing.finalCta.description')}
        </p>
        <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            to="/login"
            className="group inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#4c80ff] to-[#3162e6] px-6 text-sm font-bold text-white shadow-[0_8px_24px_rgba(54,107,240,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(54,107,240,0.38)]"
          >
            {t('landing.finalCta.startFree')}
            <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
          <Link
            to="/register"
            className="inline-flex min-h-[46px] items-center justify-center rounded-xl border border-white/[0.08] px-6 text-sm font-semibold text-[#c5ccd7] transition-colors hover:border-white/20 hover:text-white"
          >
            {t('landing.finalCta.signIn')}
          </Link>
        </div>
      </div>

      <footer className="mx-auto mt-20 max-w-[1110px] sm:mt-28">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.7fr_0.8fr_0.8fr_0.9fr] lg:gap-12">
          <div className="max-w-[280px]">
            <Link to="/" className="text-base font-bold tracking-tight text-[#e5e7eb]">
              Adl 5:8
            </Link>
            <p className="mt-4 text-[12px] leading-5 text-[#687486]">
              {t('landing.footer.description')}
            </p>
          </div>

          {footerGroups.map((group) => (
            <div key={group.key}>
              <h3 className="text-[10px] font-bold tracking-[0.12em] text-[#788394]">
                {t(`landing.footer.groups.${group.key}.title`)}
              </h3>
              <ul className="mt-4 space-y-3">
                {group.links.map((item) => (
                  <li key={item.key}>
                    {'to' in item && item.to ? (
                      <Link to={item.to} className={footerLinkClass}>
                        {t(`landing.footer.links.${item.key}`)}
                      </Link>
                    ) : 'href' in item && item.href ? (
                      <a href={item.href} className={footerLinkClass}>
                        {t(`landing.footer.links.${item.key}`)}
                      </a>
                    ) : (
                      <span className={footerLinkClass}>
                        {t(`landing.footer.links.${item.key}`)}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/[0.06] pt-5 text-[10px] text-[#596476] sm:mt-11 sm:flex-row sm:items-center sm:justify-between">
          <p>{t('landing.footer.copyright', { year: copyrightYear })}</p>
          <div className="flex items-center gap-5">
            <span>{t('landing.footer.legal.privacy')}</span>
            <span>{t('landing.footer.legal.terms')}</span>
            <span>{t('landing.footer.legal.cookies')}</span>
          </div>
        </div>
      </footer>
    </section>
  )
}
