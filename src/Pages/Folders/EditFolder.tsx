import { EditFolderSchema } from '@/Schema/Shema'
import { useStore } from '@/Store/Zustand'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

type FolderToEdit = {
  id: string
  name: string
}

type EditFolderProps = {
  folder: FolderToEdit | null
  onClose: () => void
}

export default function EditFolder({ folder, onClose }: EditFolderProps) {
  const { t } = useTranslation()
  const editFolder = useStore((state: any) => state.editFoders)
  const { register, handleSubmit, reset } = useForm({
    resolver: zodResolver(EditFolderSchema)
  })

  const Onsubmit = (e: any) => {
    editFolder({ id: folder?.id, folder: e })
    onClose()
    reset()
  }

  if (!folder) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}>
      <form onSubmit={(handleSubmit(Onsubmit))} role="dialog" aria-modal="true" aria-labelledby="edit-folder-title" className="w-full max-w-[960px] rounded-xl bg-[#1e2731] p-7 text-[#e5e7eb] shadow-2xl">
        <h2 id="edit-folder-title" className="mb-10 text-xl font-semibold">
          {t('folders.renameFolder')}
        </h2>

        <label className="relative block">
          <span className="absolute -top-2 left-3 z-10 bg-[#1e2731] px-1 text-sm text-[#d1d5db]">
            {t('folders.folderName')}
          </span>
          <input {...register('name')} type="text" defaultValue={folder.name} className="h-[60px] w-full rounded-xl border border-[#3b4651] bg-transparent px-4 text-base text-[#e5e7eb] outline-none transition-colors focus:border-[#5b8def] focus:ring-1 focus:ring-[#5b8def]"/>
        </label>

        <div className="mt-8 flex justify-end gap-3">
          <button type="button" onClick={onClose} className="h-11 rounded-lg px-4 text-sm font-medium text-[#5b8def] transition-colors hover:bg-white/[0.05]">
            {t('common.cancel')}
          </button>
          <button type="submit" className="h-11 rounded-lg bg-[#5b8def] px-5 text-sm font-medium text-white transition-colors hover:bg-[#6294f5]">
            {t('folders.update')}
          </button>
        </div>
      </form>
    </div>
  )
}
