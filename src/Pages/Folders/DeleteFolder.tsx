import { useStore } from '@/Store/Zustand'
import { Trash2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'

type FolderToDelete = {
  id: string
  name: string
}

type DeleteFolderProps = {
  folder: FolderToDelete | null
  onClose: () => void
}

export default function DeleteFolder({ folder, onClose }: DeleteFolderProps) {
  const { t } = useTranslation()
  const deleteFolder = useStore((state: any) => state.deleteFolders)

  if (!folder) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section role="dialog" aria-modal="true" aria-labelledby="delete-folder-title" className="w-full max-w-[556px] rounded-xl bg-[#1e2731] p-7 text-[#e5e7eb] shadow-2xl">
        <div className="flex items-center gap-4">
          <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-[#dc2626] text-[#f87171]">
            <Trash2 aria-hidden="true" className="size-6 fill-current" />
          </div>
          <h2 id="delete-folder-title" className="text-xl font-semibold">
            {t('folders.confirmDelete')}
          </h2>
        </div>

        <p className="mt-8 text-base leading-6 text-[#9ca3af]">
          {t('folders.deleteFolderConfirmation')}
        </p>

        <div className="mt-8 flex justify-end gap-3">
          <button type="button" onClick={onClose} className="h-11 rounded-lg px-4 text-sm font-medium text-[#d1d5db] transition-colors hover:bg-white/[0.05]">
            {t('common.cancel')}
          </button>
          <button onClick={() => {
            deleteFolder(folder.id)
            onClose()
          }} type="button" className="h-11 rounded-lg bg-[#dc2626] px-5 text-sm font-medium text-white transition-colors hover:bg-[#ef4444]">
            {t('folders.delete')}
          </button>
        </div>
      </section>
    </div>
  )
}
