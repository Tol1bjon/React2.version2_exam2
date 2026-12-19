import { createPortal } from 'react-dom'
import { Trash2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'

type DeleteDebtProps = {
  debt: { id: string } | null
  onClose: () => void
}

export default function DeleteDebt({ debt, onClose }: DeleteDebtProps) {
  const { t } = useTranslation()

  if (!debt) return null

  return createPortal(
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center bg-black/70 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') onClose()
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="close-debt-title"
        className="w-full max-w-[500px] rounded-xl bg-[#1e2731] p-6 text-[#e5e7eb] shadow-2xl"
      >
        <div className="flex items-center gap-3">
          <span className="flex size-12 items-center justify-center rounded-xl bg-[#d10d13] text-white">
            <Trash2 aria-hidden="true" className="size-5" />
          </span>
          <h2 id="close-debt-title" className="text-lg font-semibold">
            {t('debtsPage.closeDebt')}
          </h2>
        </div>
        <p className="mt-7 text-sm text-[#858d96]">
          {t('debtsPage.closeDebtConfirmation')}
        </p>
        <div className="mt-8 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="h-11 rounded-lg px-4 text-sm font-medium text-[#d1d5db] transition-colors hover:bg-white/[0.05]"
          >
            {t('common.cancel')}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="h-11 rounded-lg bg-[#24a879] px-5 text-sm font-medium text-white transition-colors hover:bg-[#218f69]"
          >
            {t('debtsPage.markAsClosed')}
          </button>
        </div>
      </section>
    </div>,
    document.body,
  )
}
