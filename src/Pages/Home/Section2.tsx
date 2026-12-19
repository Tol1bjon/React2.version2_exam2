import { useEffect, useRef, useState } from 'react'
import {
  BookOpen,
  ChartNoAxesColumnIncreasing,
  Globe2,
  ShieldCheck,
  UsersRound,
  Wallet,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'

const features = [
  { key: 'ledger', icon: BookOpen, color: 'text-[#4d85ff]', background: 'bg-[#4d85ff]/10' },
  { key: 'contacts', icon: UsersRound, color: 'text-[#24b58a]', background: 'bg-[#24b58a]/10' },
  { key: 'payments', icon: Wallet, color: 'text-[#f59e0b]', background: 'bg-[#f59e0b]/10' },
  { key: 'analytics', icon: ChartNoAxesColumnIncreasing, color: 'text-[#ef587c]', background: 'bg-[#ef587c]/10' },
  { key: 'security', icon: ShieldCheck, color: 'text-[#8b5cf6]', background: 'bg-[#8b5cf6]/10' },
  { key: 'languages', icon: Globe2, color: 'text-[#22c5d5]', background: 'bg-[#22c5d5]/10' },
] as const

export default function Section2() {
  const { t } = useTranslation()
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)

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
      { threshold: 0.12 },
    )
    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      aria-labelledby="landing-features-title"
      className="relative overflow-hidden px-5 py-20 text-white sm:px-8 sm:py-28"
    >
      <div className="relative mx-auto max-w-[1110px]">
        <div
          className={`landing-reveal text-center ${isVisible ? 'is-visible' : ''}`}
          style={{ transitionDelay: '0ms' }}
        >
          <p className="text-[11px] font-bold tracking-[0.16em] text-[#4d85ff] sm:text-xs">
            {t('landing.featureSection.label')}
          </p>
          <h2
            id="landing-features-title"
            className="mx-auto mt-4 max-w-[600px] text-3xl font-extrabold leading-tight tracking-[-0.045em] sm:text-[42px]"
          >
            <span className="block text-white">{t('landing.featureSection.titleFirst')}</span>
            <span className="block text-[#858d96]">{t('landing.featureSection.titleSecond')}</span>
          </h2>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:mt-[72px] lg:grid-cols-3">
          {features.map(({ key, icon: Icon, color, background }, index) => (
            <article
              key={key}
              className={`landing-reveal group min-h-[205px] rounded-2xl border border-white/[0.055] bg-[#0d121c] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/[0.12] hover:bg-[#101723] ${
                isVisible ? 'is-visible' : ''
              }`}
              style={{ transitionDelay: `${120 + index * 90}ms` }}
            >
              <span className={`flex size-[42px] items-center justify-center rounded-xl ${background} transition-transform duration-300 group-hover:scale-110`}>
                <Icon aria-hidden="true" className={`size-[19px] ${color}`} />
              </span>
              <h3 className="mt-5 text-base font-semibold tracking-tight text-[#f3f4f6]">
                {t(`landing.featureSection.cards.${key}.title`)}
              </h3>
              <p className="mt-4 text-[13px] leading-[1.7] text-[#788394]">
                {t(`landing.featureSection.cards.${key}.description`)}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
