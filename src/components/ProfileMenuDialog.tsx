import { useStore } from '@/Store/Zustand'
import { useTranslation } from 'react-i18next'
import { NavLink, useNavigate } from 'react-router-dom'

type ProfileMenuDialogProps = {
  open: boolean
  onClose: () => void
}

export default function ProfileMenuDialog({ open, onClose }: ProfileMenuDialogProps) {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const logOutUser = useStore((state: any) => state.LogOutUser)

  const handleLogOut = async() => {
    await logOutUser()
    onClose()
    navigate('/login')
  }

  if (!open) return null

  return (
    <dialog open aria-label={t('sidebar.profileMenu')} onCancel={(event) => {
        event.preventDefault()
        onClose()
      }} className="absolute bottom-[calc(100%+10px)] left-[120px] z-50 m-0 w-[88px] rounded-lg border border-white/[0.04] bg-[#343c45] p-2 text-[#e5e7eb] shadow-[0_12px_30px_rgba(0,0,0,0.35)]">
      <div className="space-y-0.5">
        <button type="button" onClick={handleLogOut} className="h-8 w-full rounded-md px-2 text-left text-sm text-[#e5e7eb] transition-colors hover:bg-white/[0.06]">
          {t('sidebar.logout')}
        </button>
        <NavLink to="/profile" onClick={onClose} className="flex h-8 w-full items-center rounded-md px-2 text-left text-sm text-[#e5e7eb] transition-colors hover:bg-white/[0.06]">
          {t('sidebar.profile')}
        </NavLink>
      </div>
    </dialog>
  )
}
