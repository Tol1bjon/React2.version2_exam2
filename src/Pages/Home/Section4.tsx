import { useEffect, useRef, useState } from 'react'
import {
  BadgeCheck,
  ChartNoAxesColumnIncreasing,
  HandCoins,
  UserRoundPlus,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

const steps = [
  { key: 'createAccount', icon: UserRoundPlus },
  { key: 'addDebts', icon: HandCoins },
  { key: 'trackProgress', icon: ChartNoAxesColumnIncreasing },
  { key: 'stayOrganized', icon: BadgeCheck },
] as const

export default function Section4() {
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
      aria-labelledby="landing-steps-title"
      className="relative overflow-hidden px-5 pb-24 pt-16 text-white sm:px-8 sm:pb-28 sm:pt-20"
    >
      <div className="relative mx-auto max-w-[1210px]">
        <div className={`landing-reveal text-center ${isVisible ? 'is-visible' : ''}`}>
          <p className="text-[11px] font-bold tracking-[0.16em] text-[#f59e0b] sm:text-xs">
            {t('landing.howItWorks.label')}
          </p>
          <h2
            id="landing-steps-title"
            className="mx-auto mt-4 max-w-[800px] text-3xl font-extrabold leading-tight tracking-[-0.045em] sm:text-[42px]"
          >
            <span className="text-white">{t('landing.howItWorks.titleFirst')} </span>
            <span className="text-[#858d96]">{t('landing.howItWorks.titleSecond')}</span>
          </h2>
        </div>

        <div className="relative mt-12 grid gap-5 sm:grid-cols-2 lg:mt-[72px] lg:grid-cols-4">
          <div
            aria-hidden="true"
            className="absolute left-[8%] right-[8%] top-[51px] z-0 hidden h-px bg-gradient-to-r from-transparent via-[#31538f]/60 to-transparent lg:block"
          />
          {steps.map(({ key, icon: Icon }, index) => {
            const title = t(`landing.howItWorks.steps.${key}.title`)
            const card = (
              <article
                className={`landing-reveal group relative z-10 min-h-[236px] rounded-2xl border border-white/[0.065] bg-[#0d121c] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#4d85ff]/25 hover:bg-[#101723] ${
                  isVisible ? 'is-visible' : ''
                }`}
                style={{ transitionDelay: `${100 + index * 110}ms` }}
              >
                <span aria-hidden="true" className="absolute left-6 top-[21px] text-5xl font-extrabold leading-none tracking-[-0.06em] text-white/[0.035]">
                  0{index + 1}
                </span>
                <span className="relative z-10 ml-auto flex size-10 items-center justify-center rounded-xl border border-[#31538f]/30 bg-[#17243a] text-[#4d85ff] transition-transform duration-300 group-hover:scale-110">
                  <Icon aria-hidden="true" className="size-[18px]" />
                </span>
                <h3 className="mt-7 text-base font-semibold tracking-tight text-[#f3f4f6]">
                  {title}
                </h3>
                <p className="mt-3 text-[13px] leading-[1.7] text-[#788394]">
                  {t(`landing.howItWorks.steps.${key}.description`)}
                </p>
              </article>
            )

            return key === 'createAccount' ? (
              <Link
                key={key}
                to="/register"
                aria-label={title}
                className="rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4d85ff]"
              >
                {card}
              </Link>
            ) : (
              <div key={key}>{card}</div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
