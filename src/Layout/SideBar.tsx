import { useState } from 'react'
import {
  Banknote,
  ChevronRight,
  ChevronUp,
  Folder,
  LayoutGrid,
  Scale,
  Trash2,
  UserCheck,
  Users,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { NavLink } from 'react-router-dom'
import ProfileMenuDialog from '@/components/ProfileMenuDialog'
import { useStore } from '@/Store/Zustand'


const navItems = [
  { to: '/dashboard', label: 'sidebar.dashboard', icon: LayoutGrid },
  { to: '/debt', label: 'sidebar.debts', icon: Banknote },
  { to: '/archive', label: 'sidebar.archive', icon: Trash2 },
  { to: '/contacts', label: 'sidebar.contacts', icon: Users },
  { to: '/folders', label: 'sidebar.folders', icon: Folder },
  { to: '/users', label: 'sidebar.users', icon: UserCheck },
] as const

export default function SideBar({ collapsed }: any) {
  const { t } = useTranslation()
  const user = useStore((state: any) => state.user)
  const name = user?.name?.trim() ?? ''
  const image = name.charAt(0).toUpperCase()
  const [profileMenuOpen, setProfileMenuOpen] = useState(false)

  return (
    <aside
      className={`sticky top-0 flex h-screen shrink-0 flex-col justify-between border-r border-white/[0.06] bg-[#0f1319] py-5 transition-all duration-200 ${
        collapsed ? 'w-[72px] px-2' : 'w-[240px] px-4'
      }`}
    >
      <div className="min-h-0">
        <div className="flex flex-col items-center gap-2">
          <div className="flex size-11 items-center justify-center rounded-full bg-white">
            <Scale aria-hidden="true" className="size-[21px] text-[#24364b]" strokeWidth={1.8} />
          </div>
          {!collapsed && (
            <span className="text-[11px] font-semibold tracking-wider text-[#6b7280]">
              ADL 5:8
            </span>
          )}
        </div>

        <nav aria-label={t('sidebar.navigation')} className="mt-9 space-y-1.5">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} title={collapsed ? t(label) : undefined} aria-label={t(label)} className={({ isActive }) => `flex h-11 items-center rounded-lg transition-colors ${ collapsed ? 'mx-auto w-11 justify-center' : 'w-full gap-3 px-3'
                } ${
                  isActive ? collapsed ? 'bg-[#1e293b] text-white' : 'bg-[#283248] text-white' : 'text-[#929aa6] hover:bg-white/[0.04] hover:text-white'}`
              }>
              <Icon aria-hidden="true" className="size-[19px] shrink-0" strokeWidth={1.8} />
              {!collapsed && <span className="text-[13px] font-medium">{t(label)}</span>}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className={`relative border-t border-white/[0.06] pt-4 ${ collapsed ? 'px-0' : '-mr-3 px-1' }`}>
        <button type="button" aria-label={t('sidebar.profileMenu')} aria-expanded={profileMenuOpen} onClick={() => setProfileMenuOpen((open) => !open)} className={`flex w-full items-center rounded-md text-left ${ collapsed ? 'justify-center' : 'gap-3'}`}>
          <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#273449] text-xs font-semibold text-[#dbeafe] ring-1 ring-white/10">
            {image}
          </div>
          {!collapsed && (
            <>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-[#e5e7eb]">{name}</p>
                <p className="mt-0.5 text-xs text-[#6b7280]">{t('sidebar.owner')}</p>
              </div>
              <span className="ml-auto flex size-10 shrink-0 items-center justify-center rounded-md transition-colors hover:bg-[#343c45]">
                {profileMenuOpen ? (
                  <ChevronUp aria-hidden="true" className="size-4 text-[#aeb6c2]" />
                ) : (
                  <ChevronRight aria-hidden="true" className="size-5 text-[#e5e7eb]" />
                )}
              </span>
            </>
          )}
        </button>
          <ProfileMenuDialog
            open={profileMenuOpen}
            onClose={() => setProfileMenuOpen(false)}
          />
      </div>
    </aside>
  )
}
