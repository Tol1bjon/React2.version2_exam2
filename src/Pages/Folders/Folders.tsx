import { useEffect, useState } from 'react'
import { ArrowRight, FolderClosed, MoreVertical, Plus, SquarePen, Trash2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useStore } from '@/Store/Zustand'
import AddFolder from './AddFolder'
import EditFolder from './EditFolder'
import DeleteFolder from './DeleteFolder'

export default function Folders() {
  const [addFolderOpen, setAddFolderOpen] = useState(false)
  const [openMenuId, setOpenMenuId] = useState<string | null>(null)
  const [editingFolder, setEditingFolder] = useState<{ id: string; name: string } | null>(null)
  const [deletingFolder, setDeletingFolder] = useState<{ id: string; name: string } | null>(null)
  const { t } = useTranslation()
  const folders = useStore((state: any) => state.folders)
  const getFolders = useStore((state: any) => state.getFolders)

  useEffect(() => {
    void getFolders()
  }, [getFolders])

  return (
    <div className="space-y-6">
      <header className="flex items-center justify-between gap-4">
        <h1 className="text-3xl font-semibold text-[#e5e7eb]">
          {t('folders.title')}
        </h1>
        <button type="button" onClick={() => setAddFolderOpen(true)} className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#5b8def] px-5 text-sm font-medium text-white transition-colors hover:bg-[#6294f5]">
          <Plus aria-hidden="true" className="size-4" />
          {t('folders.addFolder')}
        </button>
      </header>

      <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,340px))] gap-6">
        {folders.map((folder: any) => (
          <article key={folder.id} className="min-h-[276px] rounded-2xl border border-[#2b3640] bg-[#1e2731] p-6">
            <div className="flex items-center gap-4">
              <div className="flex size-16 shrink-0 items-center justify-center rounded-[20px] bg-[#273449] text-[#5b8def]">
                <FolderClosed aria-hidden="true" className="size-8 fill-current" />
              </div>
              <h2 className="min-w-0 flex-1 truncate text-lg font-semibold text-[#e5e7eb]">
                {folder.name}
              </h2>
              <div className="relative shrink-0" data-folder-menu>
                <button type="button" aria-label={t('folders.folderOptions', { name: folder.name })} aria-haspopup="menu" aria-expanded={openMenuId === folder.id} onClick={() => setOpenMenuId(openMenuId === folder.id ? null : folder.id)} className="flex size-8 items-center justify-center rounded-md text-[#858d96] transition-colors hover:bg-white/[0.05] hover:text-[#e5e7eb]">
                  <MoreVertical aria-hidden="true" className="size-4" />
                </button>
                {openMenuId === folder.id && (
                  <div role="menu" className="absolute left-0 top-full z-30 mt-1 w-[126px] rounded-xl bg-[#343c45] p-2 text-[#e5e7eb] shadow-[0_12px_30px_rgba(0,0,0,0.35)]">
                    <button type="button" role="menuitem" onClick={() => { setOpenMenuId(null); setEditingFolder(folder) }} className="flex h-9 w-full items-center gap-3 rounded-lg px-2 text-sm transition-colors hover:bg-white/[0.06]">
                      <SquarePen aria-hidden="true" className="size-5 text-[#d1d5db]" />
                      {t('folders.edit')}
                    </button>
                    <button type="button" role="menuitem" onClick={() => { setOpenMenuId(null); setDeletingFolder(folder) }} className="flex h-9 w-full items-center gap-3 rounded-lg px-2 text-sm text-[#ef4444] transition-colors hover:bg-white/[0.06]">
                      <Trash2 aria-hidden="true" className="size-5" />
                      {t('folders.delete')}
                    </button>
                  </div>
                )}
              </div>
            </div>

            <dl className="mt-5 space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <dt className="text-[#818b98]">{t('folders.netTotal')}</dt>
                <dd className="text-[#818b98]">
                  <span className="font-semibold text-[#10b981]">0</span> TJS
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-[#818b98]">{t('folders.owesMe')}</dt>
                <dd className="text-[#818b98]">
                  <span className="font-semibold text-[#10b981]">+0</span> TJS
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-[#818b98]">{t('folders.iOwe')}</dt>
                <dd className="text-[#818b98]">
                  <span className="font-semibold text-[#ef4444]">-0</span> TJS
                </dd>
              </div>
            </dl>

            <div className="mt-5 flex justify-end">
              <button type="button" aria-label={t('folders.openFolder', { name: folder.name })} className="flex size-8 items-center justify-center rounded-md text-[#858d96] transition-colors hover:bg-white/[0.05] hover:text-[#e5e7eb]">
                <ArrowRight aria-hidden="true" className="size-5" />
              </button>
            </div>
          </article>
        ))}
      </div>

      <AddFolder
        open={addFolderOpen}
        onClose={() => setAddFolderOpen(false)}
      />
      <EditFolder
        folder={editingFolder}
        onClose={() => setEditingFolder(null)}
      />
      <DeleteFolder
        folder={deletingFolder}
        onClose={() => setDeletingFolder(null)}
      />
    </div>
  )
}
