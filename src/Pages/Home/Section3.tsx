import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'

const stats = [
  { key: 'directions', value: 2 },
  { key: 'features', value: 6 },
  { key: 'languages', value: 3 },
  { key: 'dashboard', value: 1 },
] as const

type AnimatedStatProps = {
  value: number
  active: boolean
  label: string
  description: string
  delay: number
}

function AnimatedStat({ value, active, label, description, delay }: AnimatedStatProps) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!active) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const finalFrame = window.requestAnimationFrame(() => setCount(value))
      return () => window.cancelAnimationFrame(finalFrame)
    }

    const duration = 850
    let frame = 0
    let startTime: number | undefined

    const animateCount = (time: number) => {
      if (startTime === undefined) startTime = time
      const progress = Math.min((time - startTime) / duration, 1)
      setCount(Math.round(value * progress))
      if (progress < 1) frame = window.requestAnimationFrame(animateCount)
    }

    frame = window.requestAnimationFrame(animateCount)
    return () => window.cancelAnimationFrame(frame)
  }, [active, value])

  return (
    <article
      className={`landing-reveal flex min-h-[148px] flex-col items-center justify-center px-4 py-6 text-center ${
        active ? 'is-visible' : ''
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <p className="text-5xl font-extrabold leading-none tracking-[-0.055em] text-[#e5e7eb] sm:text-[56px]">
        {count}
      </p>
      <h2 className="mt-3 text-sm font-semibold text-[#d5d9e0] sm:text-base">
        {label}
      </h2>
      <p className="mt-2 text-xs text-[#687486] sm:text-[13px]">
        {description}
      </p>
    </article>
  )
}

export default function Section3() {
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
      { threshold: 0.2 },
    )
    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="landing-stats"
      aria-label={t('landing.stats.sectionLabel')}
      className="relative overflow-hidden px-5 py-12 text-white sm:px-8 sm:py-16"
    >
      <div className="relative mx-auto grid max-w-[1110px] grid-cols-2 divide-x divide-y divide-white/[0.06] md:grid-cols-4 md:divide-y-0">
        {stats.map(({ key, value }, index) => (
          <AnimatedStat
            key={key}
            value={value}
            active={isVisible}
            label={t(`landing.stats.${key}.label`)}
            description={t(`landing.stats.${key}.description`)}
            delay={index * 110}
          />
        ))}
      </div>
    </section>
  )
}
