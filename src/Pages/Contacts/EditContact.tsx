import { EditContactSchema } from '@/Schema/Shema'
import { useStore } from '@/Store/Zustand'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

type ContactToEdit = {
  id: string
  name: string
  phone?: string | null
  note?: string | null
}

type EditContactProps = {
  contact: ContactToEdit | null
  onClose: () => void
}

export default function EditContact({ contact, onClose }: EditContactProps) {
  const { t } = useTranslation()
  const editContact = useStore((state: any) => state.editContacts)
  const { register, handleSubmit, reset } = useForm({
    resolver: zodResolver(EditContactSchema)
  })

  const Onsubmit = (e: any) => {
    editContact({ id: contact?.id, contact: e })
    onClose()
    reset()
  }

  if (!contact) return null

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/70 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}>
      <form onSubmit={handleSubmit(Onsubmit)} role="dialog" aria-modal="true" aria-labelledby="edit-contact-title" className="w-full max-w-[960px] rounded-xl bg-[#1e2731] p-7 text-[#e5e7eb] shadow-2xl">
        <h2 id="edit-contact-title" className="mb-10 text-xl font-semibold">
          {t('contactsPage.editContact')}
        </h2>

        <div className="space-y-7">
          <label className="relative block">
            <span className="absolute -top-2 left-3 z-10 bg-[#1e2731] px-1 text-sm text-[#d1d5db]">
              {t('contactsPage.fullName')}
            </span>
            <input {...register('name')} type="text" defaultValue={contact.name} className="h-[60px] w-full rounded-xl border border-[#3b4651] bg-transparent px-4 text-base text-[#e5e7eb] outline-none focus:border-[#5b8def] focus:ring-1 focus:ring-[#5b8def]"
            />
          </label>
          <input {...register('phone')} type="tel" defaultValue={contact.phone ?? ''} placeholder={t('contactsPage.phoneOptional')} aria-label={t('contactsPage.phoneOptional')} className="h-[60px] w-full rounded-xl border border-[#3b4651] bg-transparent px-4 text-base text-[#e5e7eb] outline-none placeholder:text-[#d1d5db] focus:border-[#5b8def] focus:ring-1 focus:ring-[#5b8def]"/>
          <textarea {...register('note')} defaultValue={contact.note ?? ''} placeholder={t('contactsPage.notesOptional')} aria-label={t('contactsPage.notesOptional')} className="h-[116px] w-full resize-none rounded-xl border border-[#3b4651] bg-transparent px-4 py-4 text-base text-[#e5e7eb] outline-none placeholder:text-[#d1d5db] focus:border-[#5b8def] focus:ring-1 focus:ring-[#5b8def]"/>
        </div>

        <div className="mt-8 flex justify-end gap-3">
          <button type="button" onClick={onClose} className="h-11 rounded-lg px-4 text-sm font-medium text-[#5b8def] transition-colors hover:bg-white/[0.05]">
            {t('common.cancel')}
          </button>
          <button type="submit" className="h-11 rounded-lg bg-[#5b8def] px-5 text-sm font-medium text-white transition-colors hover:bg-[#6294f5]">
            {t('contactsPage.update')}
          </button>
        </div>
      </form>
    </div>
  )
}
