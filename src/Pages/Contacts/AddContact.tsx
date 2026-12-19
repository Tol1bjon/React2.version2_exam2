import { AddContactSchema } from '@/Schema/Shema'
import { useStore } from '@/Store/Zustand'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

type AddContactProps = {
  open: boolean
  onClose: () => void
}

export default function AddContact({ open, onClose }: AddContactProps) {
  const { t } = useTranslation()
  const addContact = useStore((state: any) => state.addContacts)
  const { register, handleSubmit, reset } = useForm({
    resolver: zodResolver(AddContactSchema)
  })

  const Onsubmit = (e: any) => {
    addContact(e)
    onClose()
    reset()
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}>
      <form onSubmit={handleSubmit(Onsubmit)} role="dialog" aria-modal="true" aria-labelledby="add-contact-title" className="w-full max-w-[960px] rounded-xl bg-[#1e2731] p-7 text-[#e5e7eb] shadow-2xl">
        <h2 id="add-contact-title" className="mb-10 text-xl font-semibold">
          {t('contactsPage.addContact')}
        </h2>

        <div className="space-y-7">
          <input {...register('name')} type="text" placeholder={t('contactsPage.fullName')} aria-label={t('contactsPage.fullName')} className="h-[60px] w-full rounded-xl border border-[#3b4651] bg-transparent px-4 text-base text-[#e5e7eb] outline-none placeholder:text-[#d1d5db] focus:border-[#5b8def] focus:ring-1 focus:ring-[#5b8def]"/>
          <input {...register('phone')} type="tel" placeholder={t('contactsPage.phoneOptional')} aria-label={t('contactsPage.phoneOptional')} className="h-[60px] w-full rounded-xl border border-[#3b4651] bg-transparent px-4 text-base text-[#e5e7eb] outline-none placeholder:text-[#d1d5db] focus:border-[#5b8def] focus:ring-1 focus:ring-[#5b8def]"/>
          <textarea {...register('note')} placeholder={t('contactsPage.notesOptional')} aria-label={t('contactsPage.notesOptional')} className="h-[116px] w-full resize-none rounded-xl border border-[#3b4651] bg-transparent px-4 py-4 text-base text-[#e5e7eb] outline-none placeholder:text-[#d1d5db] focus:border-[#5b8def] focus:ring-1 focus:ring-[#5b8def]"/>
        </div>

        <div className="mt-8 flex justify-end gap-3">
          <button type="button" onClick={onClose} className="h-11 rounded-lg px-4 text-sm font-medium text-[#5b8def] transition-colors hover:bg-white/[0.05]">
            {t('common.cancel')}
          </button>
          <button type="submit" className="h-11 rounded-lg bg-[#5b8def] px-5 text-sm font-medium text-white transition-colors hover:bg-[#6294f5]">
            {t('contactsPage.create')}
          </button>
        </div>
      </form>
    </div>
  )
}
