
import { useEffect, useState } from 'react'
import { Calculator, CircleDollarSign, ImagePlus, Plus } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import AddFolder from '@/Pages/Folders/AddFolder'
import { AddDebtSchema, type DebtDirection } from '@/Schema/Shema'
import { useStore } from '@/Store/Zustand'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

type I_OweProps = {
  open: boolean
  direction: DebtDirection
  onClose: () => void
}

export default function I_Owe({ open, direction: initialDirection, onClose }: I_OweProps) {
  const { t } = useTranslation()
  const folders = useStore((state) => state.folders)
  const getFolders = useStore((state) => state.getFolders)
  const contacts = useStore((state) => state.contacts)
  const getContacts = useStore((state) => state.getContacts)
  const addDebt = useStore((state: any) => state.addDebts)
  const [direction, setDirection] = useState<DebtDirection>(initialDirection)
  const [addFolderOpen, setAddFolderOpen] = useState(false)
  const [contactListOpen, setContactListOpen] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [selectedContactId, setSelectedContactId] = useState('')
  const selectedContact = contacts.find((contact) => contact.id === selectedContactId)
  const { register, setValue, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: zodResolver(AddDebtSchema),
    defaultValues: {
      direction: initialDirection,
      currency: 'TJS',
    },
  })

  const Onsubmit = async (data: any) => {
    setSubmitError(null)
    try {
      await addDebt({
        ...data,
        direction,
        due_date: data.due_date,
        description: data.description,
      })
      reset()
      setSelectedContactId('')
      onClose()
    } catch (error) {
      console.error(error)
      setSubmitError(error instanceof Error ? error.message : t('common.error'))
    }
  }


  useEffect(() => {
    if (open) {
      void getFolders()
      void getContacts()
    }
  }, [getContacts, getFolders, open])

  if (!open) return null

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4" onMouseDown={(event) => {
          if (event.target === event.currentTarget) onClose()
        }}>
        <form onSubmit={handleSubmit(Onsubmit)} role="dialog" aria-modal="true" aria-labelledby="add-debt-title" className="max-h-[92vh] w-full max-w-[850px] overflow-y-auto rounded-xl bg-[#1e2731] p-6 text-[#e5e7eb] shadow-2xl sm:p-7">
          <h2 id="add-debt-title" className="mb-10 flex items-center gap-3 text-lg font-semibold">
            <CircleDollarSign aria-hidden="true" className="size-6 text-[#d1d5db]" />
            {t('debtsPage.addDebt')}
          </h2>

          <div className="space-y-5">
            <label className="block space-y-2 text-sm font-medium">
              <span>{t('debtsPage.personName')} <span className="text-[#ef4444]">*</span></span>
              <span className="relative block" onBlur={(event) => {
                const nextTarget = event.relatedTarget
                if (!(nextTarget instanceof Node) || !event.currentTarget.contains(nextTarget)) {
                  setContactListOpen(false)
                }
              }}>
                <input type="hidden" {...register('contact_id')} />
                <input type="text" role="combobox" aria-expanded={contactListOpen} aria-haspopup="listbox" aria-controls="debt-contact-list" readOnly value={selectedContact?.name ?? ''} placeholder={t('debtsPage.personNamePlaceholder')} onFocus={() => setContactListOpen(true)} onClick={() => setContactListOpen(true)} className="h-[50px] w-full cursor-pointer rounded-xl border border-[#3b4651] bg-transparent px-4 text-sm outline-none transition-colors placeholder:text-[#858d96] focus:border-[#5b8def] focus:ring-1 focus:ring-[#5b8def]"/>
                {contactListOpen && (
                  <div id="debt-contact-list" role="listbox" className="absolute left-0 right-0 top-full z-20 mt-1 max-h-40 overflow-y-auto rounded-xl bg-[#2b343f] p-1 shadow-xl">
                    {contacts.length > 0 ? contacts.map((contact) => (
                      <button key={contact.id} type="button" role="option" aria-selected={contact.id === selectedContactId} onMouseDown={(event) => event.preventDefault()}
                        onClick={() => {
                          setValue('contact_id', contact.id, { shouldValidate: true })
                          setSelectedContactId(contact.id)
                          setContactListOpen(false)
                        }} className="w-full rounded-lg px-4 py-2.5 text-left text-sm text-[#d1d5db] transition-colors hover:bg-[#3b4651] hover:text-white">
                        {contact.name}
                      </button>
                    )) : (
                      <p className="px-4 py-2.5 text-sm text-[#858d96]">{t('contactsPage.empty')}</p>
                    )}
                  </div>
                )}
              </span>
              {errors.contact_id && <span className="block text-xs text-[#ef4444]">{errors.contact_id.message?.toString()}</span>}
            </label>

            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block space-y-2 text-sm font-medium">
                <span>{t('debtsPage.amount')} <span className="text-[#ef4444]">*</span></span>
                <span className="relative block">
                  <input {...register('amount')} type="number" min="0" placeholder={t('debtsPage.amountPlaceholder')} className="h-[50px] w-full rounded-xl border border-[#3b4651] bg-transparent px-4 pr-12 text-sm outline-none transition-colors placeholder:text-[#858d96] focus:border-[#5b8def] focus:ring-1 focus:ring-[#5b8def]"/>
                  <Calculator aria-hidden="true" className="absolute right-4 top-1/2 size-4 -translate-y-1/2 text-[#aeb6bf]" />
                </span>
                {errors.amount && <span className="block text-xs text-[#ef4444]">{errors.amount.message?.toString()}</span>}
              </label>

              <fieldset className="min-w-0 space-y-2">
                <legend className="mb-2 text-sm font-medium">
                  {t('debtsPage.type')} <span className="text-[#ef4444]">*</span>
                </legend>
                <div className="grid h-[50px] grid-cols-2 overflow-hidden rounded-xl border border-[#24a879]">
                  <button type="button" aria-pressed={direction === 'i_owe_them'} onClick={() => {
                    setDirection('i_owe_them')
                    setValue('direction', 'i_owe_them', { shouldValidate: true })
                  }} className={`text-sm font-medium transition-colors ${direction === 'i_owe_them' ? 'bg-[#d10d13] text-white' : 'bg-transparent text-[#ef4444] hover:bg-[#d10d13]/15'}`}>
                    {t('debtsPage.iOwe')}
                  </button>
                  <button type="button" aria-pressed={direction === 'they_owe_me'} onClick={() => {
                    setDirection('they_owe_me')
                    setValue('direction', 'they_owe_me', { shouldValidate: true })
                  }} className={`border-l border-[#24a879] text-sm font-medium transition-colors ${direction === 'they_owe_me' ? 'bg-[#148d6b] text-white' : 'bg-transparent text-[#24b58a] hover:bg-[#148d6b]/15'}`}>
                    {t('debtsPage.owesMe')}
                  </button>
                </div>
              </fieldset>
            </div>

            <div className="space-y-2">
              <label htmlFor="debt-folder" className="block text-sm font-medium">{t('debtsPage.folder')}</label>
              <div className="flex items-center gap-3">
                <select id="debt-folder" defaultValue="" className="h-[50px] min-w-0 flex-1 appearance-none rounded-xl border border-[#3b4651] bg-[#1e2731] px-4 text-sm outline-none transition-colors focus:border-[#5b8def] focus:ring-1 focus:ring-[#5b8def]">
                  {/* <option value="">{t('common.none')}</option> */}
                  {folders.map((folder) => (
                    <option key={folder.id} value={folder.id}>{folder.name}</option>
                  ))}
                </select>
                <button type="button" aria-label={t('debtsPage.quickAddFolder')} onClick={() => setAddFolderOpen(true)} className="flex size-10 shrink-0 items-center justify-center rounded-full text-[#5b8def] transition-colors hover:bg-[#5b8def]/10 hover:text-[#80a7ff]">
                  <Plus aria-hidden="true" className="size-5" />
                </button>
              </div>
            </div>

            <label className="block space-y-2 text-sm font-medium">
              <span>{t('debtsPage.dueDate')}</span>
              <input {...register('due_date')} type="date" className="h-[50px] w-full rounded-xl border border-[#3b4651] bg-transparent px-4 text-sm text-[#d1d5db] outline-none transition-colors focus:border-[#5b8def] focus:ring-1 focus:ring-[#5b8def] [color-scheme:dark]"/>
            </label>

            <label className="block space-y-2 text-sm font-medium">
              <span>{t('debtsPage.description')}</span>
              <textarea {...register('description')} rows={2} placeholder={t('debtsPage.descriptionPlaceholder')} className="w-full resize-none rounded-xl border border-[#3b4651] bg-transparent px-4 py-3 text-sm outline-none transition-colors placeholder:text-[#858d96] focus:border-[#5b8def] focus:ring-1 focus:ring-[#5b8def]"/>
            </label>

            <div className="space-y-2 text-sm font-medium">
              <p>{t('debtsPage.photo')}</p>
              <button type="button" className="flex h-[60px] w-full items-center justify-center gap-2 rounded-xl border border-dashed border-[#3b4651] text-[#858d96] transition-colors hover:border-[#5b8def] hover:text-[#d1d5db]">
                <ImagePlus aria-hidden="true" className="size-5" />
                {t('debtsPage.addPhoto')}
              </button>
            </div>
          </div>

          <div className="mt-7 flex justify-end gap-3">
            {submitError && <p role="alert" className="mr-auto self-center text-sm text-[#ef4444]">{submitError}</p>}
            <button type="button" onClick={onClose} className="h-11 rounded-lg px-4 text-sm font-medium text-[#5b8def] transition-colors hover:bg-white/[0.05]">
              {t('common.cancel')}
            </button>
            <button type="submit" className="h-11 rounded-lg bg-[#5b8def] px-5 text-sm font-medium text-white transition-colors hover:bg-[#6294f5]">
              {t('common.save')}
            </button>
          </div>
        </form>
      </div>
      <AddFolder open={addFolderOpen} onClose={() => setAddFolderOpen(false)} />
    </>
  )
}
