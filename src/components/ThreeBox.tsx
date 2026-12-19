import { Wallet, WalletCards } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useStore } from '@/Store/Zustand'

export default function ThreeBox() {
  const { t } = useTranslation()
  const debts = useStore((state) => state.debts)

  const totals = debts.reduce(
    (result, debt) => {
      if (debt.status === 'paid') return result

      if (debt.direction === 'they_owe_me') {
        result.owesMe += debt.amount
      } else {
        result.iOwe += debt.amount
      }

      return result
    },
    { owesMe: 0, iOwe: 0 },
  )

  const netTotal = totals.owesMe - totals.iOwe
  const formatAmount = (amount: number) =>
    new Intl.NumberFormat(undefined, { maximumFractionDigits: 2 }).format(amount)

  const cards = [
    {
      label: t('debtsPage.netTotal'),
      amount: netTotal,
      icon: Wallet,
      valueClass: 'text-[#f59e0b]',
      iconClass: 'bg-[#f59e0b]/15 text-[#f59e0b]',
      borderClass: 'border-[#24a879]',
    },
    {
      label: t('debtsPage.owesMe'),
      amount: totals.owesMe,
      icon: WalletCards,
      valueClass: 'text-[#24b58a]',
      iconClass: 'bg-[#24b58a]/15 text-[#24b58a]',
      borderClass: 'border-[#2b3640]',
    },
    {
      label: t('debtsPage.iOwe'),
      amount: totals.iOwe,
      icon: WalletCards,
      valueClass: 'text-[#ef3038]',
      iconClass: 'bg-[#ef3038]/15 text-[#ef3038]',
      borderClass: 'border-[#2b3640]',
    },
  ]

  return (
    <section aria-label={t('debtsPage.summary')} className="grid grid-cols-1 gap-4 py-4 sm:grid-cols-3">
      {cards.map(({ label, amount, icon: Icon, valueClass, iconClass, borderClass }) => (
        <article
          key={label}
          className={`flex min-h-[150px] items-center justify-between rounded-[28px] border ${borderClass} bg-[#1e2731] px-6 py-5`}
        >
          <div className={`flex size-[60px] shrink-0 items-center justify-center rounded-[20px] ${iconClass}`}>
            <Icon aria-hidden="true" className="size-6" />
          </div>
          <div className="text-right">
            <h2 className="text-base font-semibold text-[#858d96]">{label}</h2>
            <p className={`mt-4 text-3xl font-bold tracking-tight ${valueClass}`}>
              {formatAmount(amount)} <span className="text-base font-medium text-[#858d96]">TJS</span>
            </p>
          </div>
        </article>
      ))}
    </section>
  )
}
