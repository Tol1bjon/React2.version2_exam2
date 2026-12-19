import { useEffect, useState } from 'react'
import {
  ArrowDownLeft,
  ArrowDownUp,
  ArrowUpRight,
  CalendarDays,
  CircleCheck,
  CircleDollarSign,
  Download,
  Filter,
  MoreVertical,
  Search,
  SquarePen,
} from 'lucide-react'
import { createPortal } from 'react-dom'
import { useTranslation } from 'react-i18next'
import { useStore } from '@/Store/Zustand'
import ThreeBox from '@/components/ThreeBox'
import DeleteDebt from './DeleteDebt'
import EditDebts from './EditDebts'

export default function Debts() {
  const { t, i18n } = useTranslation()
  const debts = useStore((state: any) => state.debts)
  const contacts = useStore((state: any) => state.contacts)
  const folders = useStore((state: any) => state.folders)
  const getDebts = useStore((state: any) => state.getDebts)
  const getContacts = useStore((state: any) => state.getContacts)
  const getFolders = useStore((state: any) => state.getFolders)
  const getPayments = useStore((state: any) => state.getPayments)
  const [search, setSearch] = useState('')
  const [contactFilter, setContactFilter] = useState('')
  const [folderFilter, setFolderFilter] = useState('')
  const [paymentsByDebtId, setPaymentsByDebtId] = useState<Record<string, any[]>>({})
  const [openMenu, setOpenMenu] = useState<{ id: string; top: number; right: number } | null>(null)
  const [editingDebt, setEditingDebt] = useState<any | null>(null)
  const [closingDebt, setClosingDebt] = useState<any | null>(null)

  useEffect(() => {
    void getDebts()
    void getContacts()
    void getFolders()
  }, [getContacts, getDebts, getFolders])

  useEffect(() => {
    let active = true

    Promise.allSettled(
      debts.map(async (debt: any) => [debt.id, await getPayments(debt.id)] as const),
    ).then((results) => {
      if (!active) return

      const loadedPayments: Record<string, any[]> = {}
      results.forEach((result) => {
        if (result.status === 'fulfilled') {
          loadedPayments[result.value[0]] = result.value[1]
        } else {
          console.error(result.reason)
        }
      })
      setPaymentsByDebtId(loadedPayments)
    })

    return () => {
      active = false
    }
  }, [debts, getPayments])

  useEffect(() => {
    if (!openMenu) return

    const closeOnOutsideClick = (event: MouseEvent) => {
      if (
        event.target instanceof Element
        && !event.target.closest('[data-debt-action-menu]')
        && !event.target.closest('[data-debt-menu-trigger]')
      ) {
        setOpenMenu(null)
      }
    }
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenMenu(null)
    }

    document.addEventListener('mousedown', closeOnOutsideClick)
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('mousedown', closeOnOutsideClick)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [openMenu])

  const formatAmount = (amount: number) =>
    new Intl.NumberFormat(i18n.resolvedLanguage, { maximumFractionDigits: 2 }).format(amount)

  const formatDate = (date: string) =>
    new Intl.DateTimeFormat(i18n.resolvedLanguage, {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(new Date(date))

  const visibleDebts = debts.filter((debt: any) => {
    const contact = contacts.find((item: any) => item.id === debt.contact_id)
    const matchesSearch = (contact?.name ?? '').toLowerCase().includes(search.trim().toLowerCase())
    const matchesContact = !contactFilter || debt.contact_id === contactFilter
    const matchesFolder = !folderFilter || contact?.folder_id === folderFilter
    return matchesSearch && matchesContact && matchesFolder
  })

  return (
    <section>
      <header className="flex min-h-[72px] items-center justify-between gap-4 border-b border-white/[0.06] pb-3">
        <h1 className="text-2xl font-semibold text-[#e5e7eb]">Adl 5:8</h1>
        <div className="flex items-center gap-3">
          <button type="button" className="inline-flex h-12 items-center gap-3 rounded-full border border-[#2b3640] bg-[#1e2731] px-5 text-sm font-medium text-[#e5e7eb] transition-colors hover:bg-[#27323d]">
            <Download aria-hidden="true" className="size-4" />
            {t('debtsPage.export')}
          </button>
          <button type="button" className="inline-flex h-12 items-center gap-3 rounded-full bg-[#5b8def] px-5 text-sm font-medium text-white transition-colors hover:bg-[#6294f5]">
            <CircleDollarSign aria-hidden="true" className="size-4" />
            {t('debtsPage.quickPayment')}
          </button>
        </div>
      </header>
      <ThreeBox />

      <section className="rounded-[28px] border border-[#2b3640] bg-[#1e2731] p-4 sm:p-5" aria-label={t('sidebar.debts')}>
        <div className="space-y-4 pb-5">
          <label className="relative block">
            <Search aria-hidden="true" className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-[#858d96]" />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder={t('contactsPage.searchPlaceholder')}
              aria-label={t('contactsPage.searchPlaceholder')}
              className="h-12 w-full rounded-2xl border border-[#3b4651] bg-transparent pl-14 pr-4 text-sm text-[#e5e7eb] outline-none placeholder:text-[#858d96] focus:border-[#5b8def] focus:ring-1 focus:ring-[#5b8def]"
            />
          </label>

          <div className="flex flex-col gap-3 md:flex-row">
            <select
              value={contactFilter}
              onChange={(event) => setContactFilter(event.target.value)}
              aria-label={t('contactsPage.title')}
              className="h-12 min-w-0 flex-1 appearance-none rounded-2xl border border-[#3b4651] bg-[#1e2731] px-4 text-sm text-[#858d96] outline-none focus:border-[#5b8def]"
            >
              <option value="">{t('debtsPage.allContacts', { defaultValue: 'All Contacts' })}</option>
              {contacts.map((contact: any) => (
                <option key={contact.id} value={contact.id}>{contact.name}</option>
              ))}
            </select>
            <select
              value={folderFilter}
              onChange={(event) => setFolderFilter(event.target.value)}
              aria-label={t('folders.title')}
              className="h-12 min-w-0 flex-1 appearance-none rounded-2xl border border-[#3b4651] bg-[#1e2731] px-4 text-sm text-[#858d96] outline-none focus:border-[#5b8def]"
            >
              <option value="">{t('debtsPage.allFolders', { defaultValue: 'All Folders' })}</option>
              {folders.map((folder: any) => (
                <option key={folder.id} value={folder.id}>{folder.name}</option>
              ))}
            </select>
            <div className="flex gap-3 self-end md:self-auto">
              <button type="button" aria-label={t('debtsPage.filter', { defaultValue: 'Filter' })} className="flex size-12 items-center justify-center rounded-full border border-[#2b3640] text-[#858d96] transition-colors hover:bg-[#27323d] hover:text-[#e5e7eb]">
                <Filter aria-hidden="true" className="size-5" />
              </button>
              <button type="button" aria-label={t('debtsPage.sort', { defaultValue: 'Sort' })} className="flex size-12 items-center justify-center rounded-full border border-[#2b3640] text-[#858d96] transition-colors hover:bg-[#27323d] hover:text-[#e5e7eb]">
                <ArrowDownUp aria-hidden="true" className="size-5" />
              </button>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] border-collapse text-left">
            <thead className="bg-[#141a20] text-xs font-semibold uppercase text-[#858d96]">
              <tr>
                <th scope="col" className="px-6 py-5">{t('contactsPage.fullName')}</th>
                <th scope="col" className="px-4 py-5">{t('debtsPage.amount')}</th>
                <th scope="col" className="px-4 py-5">{t('debtsPage.progress', { defaultValue: 'Progress' })}</th>
                <th scope="col" className="px-4 py-5">{t('debtsPage.dueDate')}</th>
                <th scope="col" className="w-16 px-4 py-5" />
              </tr>
            </thead>
            <tbody>
              {visibleDebts.length > 0 ? visibleDebts.map((debt: any) => {
                const contact = contacts.find((item: any) => item.id === debt.contact_id)
                const payments = paymentsByDebtId[debt.id] ?? []
                const paidAmount = payments.reduce((total, payment) => total + Number(payment.amount), 0)
                const progress = debt.status === 'paid'
                  ? 100
                  : debt.amount > 0
                    ? Math.min(100, Math.round((paidAmount / debt.amount) * 100))
                    : 0
                const owesMe = debt.direction === 'they_owe_me'
                const amountColor = owesMe ? 'text-[#24b58a]' : 'text-[#ef3038]'

                return (
                  <tr key={debt.id} className="border-b border-white/[0.06] text-sm text-[#858d96] last:border-0">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <span className={`flex size-12 shrink-0 items-center justify-center rounded-full ${owesMe ? 'bg-[#24b58a]/15 text-[#24b58a]' : 'bg-[#ef3038]/15 text-[#ef3038]'}`}>
                          <span className="relative">
                            <CircleDollarSign aria-hidden="true" className="size-5" />
                            {owesMe
                              ? <ArrowDownLeft aria-hidden="true" className="absolute -right-1 -top-1 size-3" />
                              : <ArrowUpRight aria-hidden="true" className="absolute -right-1 -top-1 size-3" />}
                          </span>
                        </span>
                        <span className="min-w-0">
                          <span className="block truncate font-semibold text-[#e5e7eb]">{contact?.name ?? debt.contact_id}</span>
                          {debt.description && <span className="block max-w-[220px] truncate text-xs">{debt.description}</span>}
                        </span>
                      </div>
                    </td>
                    <td className={`whitespace-nowrap px-4 py-4 font-bold ${amountColor}`}>
                      {owesMe ? '+' : '-'}{formatAmount(Number(debt.amount))} <span className="text-xs font-normal text-[#858d96]">{debt.currency || 'TJS'}</span>
                    </td>
                    <td className="px-4 py-4">
                      <div className="min-w-[180px]">
                        <div className="mb-2 flex items-center justify-between gap-3">
                          <span>{paidAmount > 0 ? `${formatAmount(paidAmount)} ${t('debtsPage.paid', { defaultValue: 'paid' })}` : ''}</span>
                          <span className={`font-semibold ${amountColor}`}>{progress}%</span>
                        </div>
                        <div className="h-1.5 overflow-hidden rounded-full bg-[#2b3640]">
                          <div className={`h-full rounded-full ${owesMe ? 'bg-[#24b58a]' : 'bg-[#ef3038]'}`} style={{ width: `${progress}%` }} />
                        </div>
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-4 py-4">
                      <span className="inline-flex items-center gap-2">
                        <CalendarDays aria-hidden="true" className="size-4" />
                        {formatDate(debt.created_at)}{debt.due_date ? ` - ${formatDate(debt.due_date)}` : ''}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-right">
                      <button
                        type="button"
                        aria-label={t('contactsPage.contactActions', { name: contact?.name ?? '' })}
                        aria-haspopup="menu"
                        aria-expanded={openMenu?.id === debt.id}
                        data-debt-menu-trigger
                        onClick={(event) => {
                          if (openMenu?.id === debt.id) {
                            setOpenMenu(null)
                            return
                          }
                          const rect = event.currentTarget.getBoundingClientRect()
                          const menuHeight = 100
                          const top = rect.bottom + menuHeight > window.innerHeight
                            ? rect.top - menuHeight - 8
                            : rect.bottom + 8
                          setOpenMenu({ id: debt.id, top, right: window.innerWidth - rect.right })
                        }}
                        className="inline-flex size-8 items-center justify-center rounded-md text-[#858d96] transition-colors hover:bg-white/[0.05] hover:text-[#e5e7eb]"
                      >
                        <MoreVertical aria-hidden="true" className="size-4" />
                      </button>
                    </td>
                  </tr>
                )
              }) : (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-sm text-[#858d96]">
                    {t('debtsPage.empty', { defaultValue: 'No debts found.' })}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
      {openMenu && createPortal(
        <div
          role="menu"
          data-debt-action-menu
          style={{ position: 'fixed', top: openMenu.top, right: openMenu.right }}
          className="z-[100] w-[196px] rounded-2xl bg-[#343c45] p-2 text-[#e5e7eb] shadow-[0_12px_30px_rgba(0,0,0,0.35)]"
        >
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              const debt = debts.find((item: any) => item.id === openMenu.id)
              setOpenMenu(null)
              setEditingDebt(debt ?? null)
            }}
            className="flex h-[42px] w-full items-center gap-3 rounded-lg px-3 text-left text-sm transition-colors hover:bg-white/[0.06]"
          >
            <SquarePen aria-hidden="true" className="size-5" />
            {t('contactsPage.edit')}
          </button>
          <button type="button" role="menuitem" onClick={() => {
            setClosingDebt(debts.find((item: any) => item.id === openMenu.id) ?? null)
            setOpenMenu(null)
          }} className="flex h-[42px] w-full items-center gap-3 rounded-lg px-3 text-left text-sm text-[#24b58a] transition-colors hover:bg-white/[0.06]">
            <CircleCheck aria-hidden="true" className="size-5" />
            {t('debtsPage.markAsClosed')}
          </button>
        </div>,
        document.body,
      )}
      <EditDebts debt={editingDebt} onClose={() => setEditingDebt(null)} />
      <DeleteDebt debt={closingDebt} onClose={() => setClosingDebt(null)} />
    </section>
  )
}
