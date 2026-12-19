import { useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import ThreeBox from '@/components/ThreeBox'
import { useStore } from '@/Store/Zustand'

type DashboardDebt = {
  id: string
  contact_id: string
  direction: 'they_owe_me' | 'i_owe_them'
  amount: number
  currency?: string | null
  created_at: string
}

type DashboardPayment = {
  id: string
  amount: number | string
  note?: string | null
  paid_at?: string | null
  created_at?: string | null
}

const MONTHS = Array.from({ length: 12 }, (_, month) => month)
const CHART_WIDTH = 800
const CHART_HEIGHT = 310
const CHART_PADDING = { top: 16, right: 12, bottom: 38, left: 52 }

export default function Dashboard() {
  const user = useStore((state: any) => state.user)
  const name = user?.name?.trim()
  const { t, i18n } = useTranslation()
  const debts = useStore((state: any) => state.debts as DashboardDebt[])
  const contacts = useStore((state: any) => state.contacts)
  const paymentsByDebtId = useStore((state: any) => state.paymentsByDebtId as Record<string, DashboardPayment[]>)
  const getDebts = useStore((state: any) => state.getDebts)
  const getContacts = useStore((state: any) => state.getContacts)
  const getPayments = useStore((state: any) => state.getPayments)
  const [currentYear] = useState(() => new Date().getFullYear())
  const [selectedYear, setSelectedYear] = useState(currentYear)
  const [paymentsLoading, setPaymentsLoading] = useState(true)
  const [paymentsError, setPaymentsError] = useState(false)

  useEffect(() => {
    let active = true

    const loadDashboardData = async () => {
      try {
        const [loadedDebts] = await Promise.all([getDebts(), getContacts()])
        if (!Array.isArray(loadedDebts)) {
          if (active) {
            setPaymentsError(true)
            setPaymentsLoading(false)
          }
          return
        }

        const results = await Promise.allSettled(
          loadedDebts.map((debt: DashboardDebt) => getPayments(debt.id)),
        )
        if (active) {
          setPaymentsError(results.some((result) => result.status === 'rejected'))
          setPaymentsLoading(false)
        }
      } catch (error) {
        console.error(error)
        if (active) {
          setPaymentsError(true)
          setPaymentsLoading(false)
        }
      }
    }

    void loadDashboardData()
    return () => {
      active = false
    }
  }, [getContacts, getDebts, getPayments])

  const years = useMemo(() => {
    const debtYears = debts
      .map((debt) => new Date(debt.created_at).getFullYear())
      .filter((year) => Number.isFinite(year))
    return [...new Set([currentYear, ...debtYears])].sort((a, b) => b - a)
  }, [currentYear, debts])

  const monthlyTotals = useMemo(() => {
    const totals = {
      lent: Array<number>(12).fill(0),
      borrowed: Array<number>(12).fill(0),
    }

    debts.forEach((debt) => {
      const createdAt = new Date(debt.created_at)
      if (Number.isNaN(createdAt.getTime()) || createdAt.getFullYear() !== selectedYear) return

      const series = debt.direction === 'they_owe_me' ? totals.lent : totals.borrowed
      series[createdAt.getMonth()] += Number(debt.amount) || 0
    })

    return totals
  }, [debts, selectedYear])

  const recentPayments = useMemo(() => (
    debts.flatMap((debt) => {
      const contact = contacts.find((item: any) => item.id === debt.contact_id)
      return (paymentsByDebtId[debt.id] ?? []).map((payment) => ({
        ...payment,
        debt,
        contactName: contact?.name ?? '',
        date: payment.paid_at ?? payment.created_at ?? '',
      }))
    })
      .filter((payment) => payment.date && !Number.isNaN(Date.parse(payment.date)))
      .sort((a, b) => Date.parse(b.date) - Date.parse(a.date))
      .slice(0, 5)
  ), [contacts, debts, paymentsByDebtId])

  const locale = i18n.resolvedLanguage
  const monthLabels = MONTHS.map((month) =>
    new Intl.DateTimeFormat(locale, { month: 'short', timeZone: 'UTC' })
      .format(new Date(Date.UTC(selectedYear, month, 1))),
  )
  const maxAmount = Math.max(0, ...monthlyTotals.lent, ...monthlyTotals.borrowed)
  const tickStep = Math.max(5000, Math.ceil(maxAmount / 5 / 5000) * 5000)
  const chartMax = tickStep * 5
  const plotWidth = CHART_WIDTH - CHART_PADDING.left - CHART_PADDING.right
  const plotHeight = CHART_HEIGHT - CHART_PADDING.top - CHART_PADDING.bottom
  const pointX = (month: number) => CHART_PADDING.left + (month / 11) * plotWidth
  const pointY = (amount: number) => CHART_PADDING.top + (1 - amount / chartMax) * plotHeight
  const makeLine = (values: number[]) =>
    values.map((value, month) => `${pointX(month)},${pointY(value)}`).join(' ')
  const formatAmount = (amount: number) =>
    new Intl.NumberFormat(locale, { maximumFractionDigits: 2 }).format(amount)
  const formatAxisAmount = (amount: number) =>
    new Intl.NumberFormat(locale, { notation: 'compact', maximumFractionDigits: 0 }).format(amount)
  const formatPaymentDate = (date: string) =>
    new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short', year: 'numeric' })
      .format(new Date(date))

  return (
    <div>
      <h1 className="text-2xl font-semibold text-[#e5e7eb]">
        {name ? t('dashboard.welcome', { name }) : t('dashboard.welcomeWithoutName')}
      </h1>
      <ThreeBox />

      <section className="mt-2 grid gap-6 lg:grid-cols-[2fr_1fr]">
        <article className="min-w-0 rounded-2xl border border-[#2b3640] bg-[#1e2731] p-5 sm:p-7">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-base font-semibold text-[#e5e7eb]">
              {t('dashboard.monthlyOverview')}
            </h2>
            <select
              aria-label={t('dashboard.selectYear')}
              value={selectedYear}
              onChange={(event) => setSelectedYear(Number(event.target.value))}
              className="h-10 rounded-lg border border-[#3b4651] bg-[#1e2731] px-3 text-sm text-[#e5e7eb] outline-none focus:border-[#5b8def]"
            >
              {years.map((year) => <option key={year} value={year}>{year}</option>)}
            </select>
          </div>

          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#e5e7eb]">
            <span className="inline-flex items-center gap-1">
              <span className="size-3 rounded-full bg-[#24b58a]" />
              {t('dashboard.lent')}
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="size-3 rounded-full bg-[#ef3038]" />
              {t('dashboard.borrowed')}
            </span>
          </div>

          <svg
            role="img"
            aria-label={t('dashboard.monthlyOverview')}
            viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
            className="mt-3 h-[310px] w-full"
          >
            {Array.from({ length: 6 }, (_, index) => {
              const amount = tickStep * (5 - index)
              const y = CHART_PADDING.top + (index / 5) * plotHeight
              return (
                <g key={amount}>
                  <line
                    x1={CHART_PADDING.left}
                    y1={y}
                    x2={CHART_WIDTH - CHART_PADDING.right}
                    y2={y}
                    stroke="#2b3640"
                    strokeDasharray="3 4"
                  />
                  <text
                    x={CHART_PADDING.left - 8}
                    y={y + 4}
                    fill="#858d96"
                    fontSize="11"
                    textAnchor="end"
                  >
                    {formatAxisAmount(amount)}
                  </text>
                </g>
              )
            })}

            <polyline
              points={makeLine(monthlyTotals.lent)}
              fill="none"
              stroke="#24b58a"
              strokeWidth="3"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            <polyline
              points={makeLine(monthlyTotals.borrowed)}
              fill="none"
              stroke="#ef3038"
              strokeWidth="3"
              strokeLinejoin="round"
              strokeLinecap="round"
            />

            {MONTHS.map((month) => (
              <g key={month}>
                <circle cx={pointX(month)} cy={pointY(monthlyTotals.lent[month])} r="4" fill="#24b58a" stroke="#e5e7eb" strokeWidth="1.5" />
                <circle cx={pointX(month)} cy={pointY(monthlyTotals.borrowed[month])} r="4" fill="#ef3038" stroke="#e5e7eb" strokeWidth="1.5" />
                <text
                  x={pointX(month)}
                  y={CHART_HEIGHT - 8}
                  fill="#858d96"
                  fontSize="11"
                  textAnchor="middle"
                >
                  {monthLabels[month]}
                </text>
              </g>
            ))}
          </svg>
        </article>

        <article className="min-h-[220px] overflow-hidden rounded-2xl border border-[#2b3640] bg-[#1e2731]">
          <h2 className="border-b border-[#2b3640] px-6 py-5 text-base font-semibold text-[#e5e7eb]">
            {t('dashboard.recentPayments')}
          </h2>
          {paymentsLoading ? (
            <p className="px-6 py-12 text-center text-sm text-[#858d96]">
              {t('dashboard.loadingPayments')}
            </p>
          ) : paymentsError ? (
            <p role="alert" className="px-6 py-12 text-center text-sm text-[#ef777c]">
              {t('dashboard.paymentsError')}
            </p>
          ) : recentPayments.length === 0 ? (
            <p className="px-6 py-12 text-center text-sm text-[#858d96]">
              {t('dashboard.noRecentPayments')}
            </p>
          ) : (
            <ul className="divide-y divide-[#2b3640] px-5">
              {recentPayments.map((payment) => (
                <li key={payment.id} className="flex items-center justify-between gap-3 py-4">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-[#e5e7eb]">
                      {payment.contactName || payment.debt.contact_id}
                    </p>
                    <p className="mt-1 truncate text-xs text-[#858d96]">
                      {payment.note || formatPaymentDate(payment.date)}
                    </p>
                  </div>
                  <p className="shrink-0 text-right text-sm font-semibold text-[#24b58a]">
                    +{formatAmount(Number(payment.amount))}
                    <span className="ml-1 text-xs font-normal text-[#858d96]">
                      {payment.debt.currency || 'TJS'}
                    </span>
                  </p>
                </li>
              ))}
            </ul>
          )}
        </article>
      </section>
    </div>
  )
}
