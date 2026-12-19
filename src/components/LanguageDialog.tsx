import { useTranslation } from 'react-i18next'

type LanguageDialogProps = {
  open: boolean
  onClose: () => void
}

const languages = [
  { label: 'English', code: 'en', shortCode: 'EN' },
  { label: 'Русский', code: 'ru', shortCode: 'RU' },
  { label: 'Тоҷикӣ', code: 'tj', shortCode: 'TJ' },
]

export default function LanguageDialog({ open, onClose }: LanguageDialogProps) {
  const { t, i18n } = useTranslation()

  if (!open) return null

  return (
    <dialog
      open
      aria-label={t('header.chooseLanguage')}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      className="absolute left-1/2 top-[calc(100%+12px)] z-50 m-0 w-[225px] -translate-x-1/2 rounded-xl border border-white/[0.04] bg-[#1d252f] p-2 text-[#e5e7eb] shadow-[0_16px_40px_rgba(0,0,0,0.35)]"
    >
      <div className="space-y-1">
        {languages.map((language) => (
          <button
            key={language.shortCode}
            type="button"
            aria-pressed={i18n.resolvedLanguage === language.code}
            onClick={() => {
              void i18n.changeLanguage(language.code)
              onClose()
            }}
            className={`flex h-[50px] w-full items-center gap-2 rounded-lg px-4 text-left text-sm transition-colors ${
              i18n.resolvedLanguage === language.code
                ? 'bg-[#283953] text-[#e5e7eb]'
                : 'text-[#c6cbd2] hover:bg-white/[0.04]'
            }`}
          >
            <span>{language.label}</span>
            <span className="text-xs font-medium text-[#788392]">({language.shortCode})</span>
          </button>
        ))}
      </div>
    </dialog>
  )
}
