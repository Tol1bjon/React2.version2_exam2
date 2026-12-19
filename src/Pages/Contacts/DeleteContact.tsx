import { useStore } from '@/Store/Zustand'
import { Trash2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'

type ContactToDelete = {
  id: string
  name: string
}

type DeleteContactProps = {
  contact: ContactToDelete | null
  onClose: () => void
}

export default function DeleteContact({ contact, onClose }: DeleteContactProps) {
  const { t } = useTranslation()
  const deleteContact = useStore((state: any) => state.deleteContacts)

  if (!contact) return null

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/70 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}>
      <section role="dialog" aria-modal="true" aria-labelledby="delete-contact-title" className="w-full max-w-[556px] rounded-xl bg-[#1e2731] p-7 text-[#e5e7eb] shadow-2xl">
        <div className="flex items-center gap-4">
          <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-[#dc1717] text-[#f04444]">
            <Trash2 aria-hidden="true" className="size-6 fill-current" />
          </div>
          <h2 id="delete-contact-title" className="text-xl font-semibold">
            {t('contactsPage.confirmDelete')}
          </h2>
        </div>

        <p className="mt-8 text-base leading-6 text-[#858d96]">
          {t('contactsPage.deleteContactConfirmation')}
        </p>

        <div className="mt-8 flex justify-end gap-3">
          <button type="button" onClick={onClose} className="h-11 rounded-lg px-4 text-sm font-medium text-[#d1d5db] transition-colors hover:bg-white/[0.05]">
            {t('common.cancel')}
          </button>
          <button onClick={() => {
            deleteContact(contact.id)
            onClose()
          }} type="button" className="h-11 rounded-lg bg-[#dc2626] px-5 text-sm font-medium text-white transition-colors hover:bg-[#ef4444]">
            {t('contactsPage.delete')}
          </button>
        </div>
      </section>
    </div>
  )
}
