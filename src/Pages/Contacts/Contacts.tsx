import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { HandCoins, MoreVertical, Plus, SquarePen, Trash2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useStore } from '@/Store/Zustand'
import AddContact from './AddContact'
import DeleteContact from './DeleteContact'
import EditContact from './EditContact'

export default function Contacts() {
  const { t } = useTranslation()
  const [search, setSearch] = useState('')
  const [addContactOpen, setAddContactOpen] = useState(false)
  const [openMenu, setOpenMenu] = useState<{ id: string; top: number; right: number } | null>(null)
  const [deletingContact, setDeletingContact] = useState<{ id: string; name: string } | null>(null)
  const [editingContact, setEditingContact] = useState<any>(null)
  const contacts = useStore((state: any) => state.contacts)
  const getContacts = useStore((state: any) => state.getContacts)

  useEffect(() => {
    void getContacts()
  }, [getContacts])

  const filteredContacts = contacts.filter((contact: any) =>
    contact.name.toLowerCase().includes(search.trim().toLowerCase()),
  )

  return (
    <div className="space-y-6">
      <header className="flex items-center justify-between gap-4">
        <h1 className="text-3xl font-semibold text-[#e5e7eb]">
          {t('contactsPage.title')}
        </h1>
        <button type="button" onClick={() => setAddContactOpen(true)} className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#5b8def] px-5 text-sm font-medium text-white transition-colors hover:bg-[#6294f5]">
          <Plus aria-hidden="true" className="size-4" />
          {t('contactsPage.addContact')}
        </button>
      </header>

      <section className="overflow-hidden rounded-2xl border border-[#2b3640] bg-[#1e2731]">
        <div className="border-b border-white/[0.06] p-5">
          <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder={t('contactsPage.searchPlaceholder')} aria-label={t('contactsPage.searchPlaceholder')} className="h-[60px] w-full rounded-xl border border-[#3b4651] bg-transparent px-4 text-sm text-[#e5e7eb] outline-none placeholder:text-[#858d96] focus:border-[#5b8def] focus:ring-1 focus:ring-[#5b8def]"/>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left">
            <thead className="bg-[#141a20] text-xs font-semibold uppercase text-[#e5e7eb]">
              <tr>
                <th scope="col" className="px-5 py-4">{t('contactsPage.fullName')}</th>
                <th scope="col" className="px-5 py-4">{t('contactsPage.phone')}</th>
                <th scope="col" className="px-5 py-4">{t('contactsPage.netTotal')}</th>
                <th scope="col" className="px-5 py-4">{t('contactsPage.notes')}</th>
                <th scope="col" className="px-5 py-4 text-right">{t('contactsPage.actions')}</th>
              </tr>
            </thead>
            <tbody>
              {filteredContacts.length > 0 ? (
                filteredContacts.map((contact: any) => (
                  <tr key={contact.id} className="border-t border-white/[0.06] text-sm text-[#d1d5db]">
                    <td className="px-5 py-5 text-[#e5e7eb]">{contact.name}</td>
                    <td className="px-5 py-5">{contact.phone || '—'}</td>
                    <td className="px-5 py-5 text-[#818b98]">0 TJS</td>
                    <td className="max-w-[240px] truncate px-5 py-5">{contact.note || '—'}</td>
                    <td className="px-5 py-3 text-right">
                      <button type="button" aria-label={t('contactsPage.contactActions', { name: contact.name })} aria-haspopup="menu" aria-expanded={openMenu?.id === contact.id} data-contact-action-trigger onClick={(event) => {
                        if (openMenu?.id === contact.id) {
                          setOpenMenu(null)
                          return
                        }
                        const rect = event.currentTarget.getBoundingClientRect()
                        setOpenMenu({ id: contact.id, top: rect.bottom + 8, right: window.innerWidth - rect.right })
                      }} className="inline-flex size-8 items-center justify-center rounded-md text-[#858d96] transition-colors hover:bg-white/[0.05] hover:text-[#e5e7eb]">
                        <MoreVertical aria-hidden="true" className="size-4" />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="h-[60px] px-5 text-center text-sm text-[#e5e7eb]">
                    {t('contactsPage.empty')}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>


      {openMenu && createPortal(
        <div role="menu" data-contact-action-menu style={{ position: 'fixed', top: openMenu.top, right: openMenu.right }} className="z-[100] w-[151px] rounded-xl bg-[#343c45] p-2 text-[#e5e7eb] shadow-[0_12px_30px_rgba(0,0,0,0.35)]">
          <button type="button" role="menuitem" onClick={() => setOpenMenu(null)} className="flex h-[42px] w-full items-center gap-3 rounded-lg px-3 text-left text-sm transition-colors hover:bg-white/[0.06]">
            <HandCoins aria-hidden="true" className="size-5" />
            {t('contactsPage.addDebt')}
          </button>
          <button type="button" role="menuitem" onClick={() => {
            const contact = contacts.find((item: any) => item.id === openMenu.id)
            setOpenMenu(null)
            if (contact) setEditingContact(contact)
          }} className="flex h-[42px] w-full items-center gap-3 rounded-lg px-3 text-left text-sm transition-colors hover:bg-white/[0.06]">
            <SquarePen aria-hidden="true" className="size-5" />
            {t('contactsPage.edit')}
          </button>
          <button type="button" role="menuitem" onClick={() => {
            const contact = contacts.find((item: any) => item.id === openMenu.id)
            setOpenMenu(null)
            if (contact) setDeletingContact(contact)
          }} className="flex h-[42px] w-full items-center gap-3 rounded-lg px-3 text-left text-sm text-[#ef4444] transition-colors hover:bg-white/[0.06]">
            <Trash2 aria-hidden="true" className="size-5" />
            {t('contactsPage.delete')}
          </button>
        </div>,
        document.body,
      )}


      <AddContact
        open={addContactOpen}
        onClose={() => setAddContactOpen(false)}
      />
      <DeleteContact
        contact={deletingContact}
        onClose={() => setDeletingContact(null)}
      />
      {editingContact && (
        <EditContact
          key={editingContact.id}
          contact={editingContact}
          onClose={() => setEditingContact(null)}
        />
      )}
    </div>
  )
}
