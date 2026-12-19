import { useEffect, useState } from 'react'
import { ArrowDownRight, ArrowUpRight, Calculator, CircleDollarSign, ImagePlus, Plus } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useStore } from '@/Store/Zustand'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { EditDebtSchema } from '@/Schema/Shema'

type EditDebtsProps = {
  debt: any | null
  onClose: () => void
}

export default function EditDebts({ debt, onClose }: EditDebtsProps) {
  const { t } = useTranslation()
  const contacts = useStore((state: any) => state.contacts)
  const folders = useStore((state: any) => state.folders)
  const editDebt = useStore((state: any) => state.editDebts)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: zodResolver(EditDebtSchema)
  })

  useEffect(() => {
    if (!debt) return

    reset({
      contact_id: debt.contact_id,
      direction: debt.direction,
      amount: debt.amount,
      currency: debt.currency ?? 'TJS',
      description: debt.description ?? '',
      due_date: debt.due_date?.slice(0, 10) ?? '',
    })
  }, [debt, reset])

  const Onsubmit = async (data: any) => {
    setSubmitError(null)
    try {
      await editDebt({
        id: debt.id,
        debt: {
          ...data,
          due_date: data.due_date || undefined,
          description: data.description || undefined,
        },
      })
      reset()
      onClose()
    } catch (error) {
      console.error(error)
      setSubmitError(error instanceof Error ? error.message : t('common.error'))
    }
  }

  if (!debt) return null

  const contact = contacts.find((item: any) => item.id === debt.contact_id)
  const folder = folders.find((item: any) => item.id === contact?.folder_id)
  const owesMe = debt.direction === 'they_owe_me'

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}>
      <form onSubmit={handleSubmit(Onsubmit)} role="dialog" aria-modal="true" aria-labelledby="edit-debt-title" className="max-h-[92vh] w-full max-w-[865px] overflow-y-auto rounded-xl bg-[#1e2731] p-6 text-[#e5e7eb] shadow-2xl sm:p-7">
        <h2 id="edit-debt-title" className="mb-10 flex items-center gap-3 text-lg font-semibold">
          <CircleDollarSign aria-hidden="true" className="size-6 text-[#d1d5db]" />
          {t('debtsPage.editDebt')}
        </h2>

        <div className="space-y-5">
          <label className="block space-y-2 text-sm font-medium">
            <span>{t('debtsPage.personName')} <span className="text-[#ef4444]">*</span></span>
            <select {...register('contact_id')} className="h-[50px] w-full rounded-xl border border-[#3b4651] bg-[#1e2731] px-4 text-sm text-[#d1d5db] outline-none focus:border-[#5b8def]">
              <option value="">{t('debtsPage.personNamePlaceholder')}</option>
              {contacts.map((item: any) => (
                <option key={item.id} value={item.id}>{item.name}</option>
              ))}
            </select>
            {errors.contact_id && <span className="block text-xs text-[#ef4444]">{errors.contact_id.message?.toString()}</span>}
          </label>

          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block space-y-2 text-sm font-medium">
              <span>{t('debtsPage.amount')} <span className="text-[#ef4444]">*</span></span>
              <span className="relative block">
                <input {...register('amount')} type="number" className="h-[50px] w-full rounded-xl border border-[#3b4651] bg-transparent px-4 pr-12 text-sm text-[#d1d5db] outline-none"/>
                <Calculator aria-hidden="true" className="absolute right-4 top-1/2 size-4 -translate-y-1/2 text-[#aeb6bf]" />
              </span>
              {errors.amount && <span className="block text-xs text-[#ef4444]">{errors.amount.message?.toString()}</span>}
            </label>

            <div className="space-y-2">
              <p className="text-sm font-medium">
                {t('debtsPage.type')} <span className="text-[#ef4444]">*</span>
              </p>
              <div className={`grid h-[50px] grid-cols-2 overflow-hidden rounded-xl border ${owesMe ? 'border-[#24a879]' : 'border-[#ef3038]'}`}>
                <input type="hidden" {...register('direction')} />
                <div className={`flex items-center justify-center gap-2 text-sm font-medium ${owesMe ? 'bg-transparent text-[#ef3038]' : 'bg-[#d10d13] text-white'}`}>
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                  {t('debtsPage.iOwe')}
                </div>
                <div className={`flex items-center justify-center gap-2 border-l border-[#24a879] text-sm font-medium ${owesMe ? 'bg-[#148d6b] text-white' : 'bg-transparent text-[#24b58a]'}`}>
                  <ArrowDownRight aria-hidden="true" className="size-4" />
                  {t('debtsPage.owesMe')}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <span className="block text-sm font-medium">{t('debtsPage.folder')}</span>
            <div className="flex items-center gap-3">
              <div className="flex h-[50px] min-w-0 flex-1 items-center justify-between rounded-xl border border-[#3b4651] px-4 text-sm text-[#d1d5db]">
                <span>{folder?.name ?? t('common.none')}</span>
                <span aria-hidden="true" className="size-0 border-x-[6px] border-t-[6px] border-x-transparent border-t-[#d1d5db]" />
              </div>
              <button type="button" aria-label={t('debtsPage.quickAddFolder')} className="flex size-10 shrink-0 items-center justify-center rounded-full text-[#5b8def]">
                <Plus aria-hidden="true" className="size-5" />
              </button>
            </div>
          </div>

          <label className="block space-y-2 text-sm font-medium">
            <span>{t('debtsPage.dueDate')}</span>
            <input {...register('due_date')} type="date" className="h-[50px] w-full rounded-xl border border-[#3b4651] bg-transparent px-4 text-sm text-[#d1d5db] outline-none [color-scheme:dark]"/>
          </label>

          <label className="block space-y-2 text-sm font-medium">
            <span>{t('debtsPage.description')}</span>
            <textarea {...register('description')} rows={2} placeholder={t('debtsPage.descriptionPlaceholder')} className="w-full resize-none rounded-xl border border-[#3b4651] bg-transparent px-4 py-3 text-sm text-[#d1d5db] outline-none placeholder:text-[#858d96]"/>
          </label>

          <div className="space-y-2 text-sm font-medium">
            <p>{t('debtsPage.photo')}</p>
            <div className="flex h-[60px] w-full items-center justify-center gap-2 rounded-xl border border-dashed border-[#3b4651] text-[#858d96]">
              <ImagePlus aria-hidden="true" className="size-5" />
              {t('debtsPage.addPhoto')}
            </div>
          </div>
        </div>

        <div className="mt-7 flex justify-end gap-3">
          {submitError && <p role="alert" className="mr-auto self-center text-sm text-[#ef4444]">{submitError}</p>}
          <button type="button" onClick={onClose} className="h-11 rounded-lg px-4 text-sm font-medium text-[#5b8def] transition-colors hover:bg-white/[0.05]">
            {t('common.cancel')}
          </button>
          <button type="submit" className="h-11 rounded-lg bg-[#5b8def] px-5 text-sm font-medium text-white">
            {t('common.save')}
          </button>
        </div>
      </form>
    </div>
  )
}
