import { useState } from 'react'
import {
  ChevronRight,
  Languages,
  LogOut,
  Pencil,
  Sun,
  UserRound,
  Users,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { NavLink, useNavigate } from 'react-router-dom'
import { useStore } from '@/Store/Zustand'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { UpdateUserSchema } from '@/Schema/Shema'

const languages = [
  { code: 'en', region: 'GB', label: 'English' },
  { code: 'ru', region: 'RU', label: 'Русский' },
  { code: 'tj', region: 'TJ', label: 'Тоҷикӣ' },
] as const

export default function Profile() {
  const [editing, setEditing] = useState(false)
  const { t, i18n } = useTranslation()
  const navigate = useNavigate()
  const user = useStore((state: any) => state.user)
  const name = user?.name?.trim() ?? ''
  const image = name.charAt(0).toUpperCase()
  const logOutUser = useStore((state: any) => state.LogOutUser)
  const updateUser = useStore((state: any) => state.UpdateUser)

  const { register, handleSubmit } = useForm({
    resolver: zodResolver(UpdateUserSchema)
  })

  const onSubmit = ({ name }: any) => {
    updateUser(name)
    setEditing(false)
  }

  const handleLogOut = async () => {
    await logOutUser()
    navigate('/login')
  }


  return (
    <div className="space-y-3">
      <h1 className="text-xl font-semibold text-[#e5e7eb]">{t('profile.title')}</h1>

      {editing ? (
        <section className="flex min-h-[300px] flex-col items-center rounded-xl border border-[#2b3640] bg-[#1e2731] px-4 py-8">
          <div className="flex size-[72px] items-center justify-center rounded-full border-2 border-[#5b8def] bg-[#273449] text-2xl font-semibold text-[#dbeafe] ring-1 ring-white/10">
            <span aria-hidden="true">{image}</span>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="mt-4 w-full max-w-[338px] space-y-3">
            <label className="relative block">
              <span className="absolute -top-2 left-3 z-10 bg-[#1e2731] px-1 text-[11px] text-[#d1d5db]">
                {t('profile.username')}
              </span>
              <input defaultValue={user?.name} {...register('name')} placeholder={t('profile.usernamePlaceholder')} className="h-11 w-full rounded-md border border-[#3b4651] bg-transparent px-3 text-sm text-[#e5e7eb] outline-none placeholder:text-[#858d96] focus:border-[#5b8def]"/>
            </label>

            <label className="relative block">
              <span className="absolute -top-2 left-3 z-10 bg-[#1e2731] px-1 text-[11px] text-[#d1d5db]">
                {t('profile.email')}
              </span>
              <input defaultValue={user?.email} type="email" placeholder={t('profile.emailPlaceholder')} className="h-11 w-full rounded-md border border-[#3b4651] bg-transparent px-3 text-sm text-[#e5e7eb] outline-none placeholder:text-[#858d96] focus:border-[#5b8def]"/>
            </label>

            <div className="flex justify-end gap-2 pt-1">
              <button type="button" onClick={() => setEditing(false)} className="h-9 rounded-md border border-[#cbd5e1] px-4 text-sm text-[#e5e7eb] transition-colors hover:bg-white/[0.05]">
                {t('common.cancel')}
              </button>
              <button type="submit" className="h-9 rounded-md bg-[#5b8def] px-4 text-sm font-medium text-white transition-colors hover:bg-[#6294f5]">
                {t('common.save')}
              </button>
            </div>
          </form>
        </section>
      ) : (
        <section className="flex min-h-[220px] flex-col items-center justify-center rounded-xl border border-[#2b3640] bg-[#1e2731] px-4 py-8">
          <div className="flex size-[72px] items-center justify-center rounded-full border-2 border-[#5b8def] bg-[#273449] text-2xl font-semibold text-[#dbeafe] ring-1 ring-white/10">
            <span aria-hidden="true">{image}</span>
          </div>
          <div className="mt-4 flex items-center gap-1">
            <h2 className="text-sm font-semibold text-[#e5e7eb]">{name}</h2>
            <button type="button" aria-label={t('profile.editProfile')} onClick={() => setEditing(true)} className="group relative flex size-8 items-center justify-center rounded-md text-[#5b8def] transition-colors hover:bg-[#283248]">
              <Pencil aria-hidden="true" className="size-3.5" />
              <span className="pointer-events-none absolute left-1/2 top-full z-10 mt-1 -translate-x-1/2 whitespace-nowrap rounded-md bg-[#343c45] px-2 py-1 text-[10px] text-[#d1d5db] opacity-0 shadow-lg transition-opacity group-hover:opacity-100">
                {t('profile.editProfile')}
              </span>
            </button>
          </div>
          <span className="mt-1 rounded-full bg-[#1d4ed8]/50 px-2 py-0.5 text-[11px] font-medium text-[#dbeafe]">
            {t('sidebar.owner')}
          </span>
        </section>
      )}

      <NavLink to="/users" className="flex min-h-[72px] items-center gap-3 rounded-xl border border-[#2b3640] bg-[#1e2731] px-4 py-3 transition-colors hover:bg-[#222c38]">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#14b8a6]/10 text-[#2dd4bf]">
          <Users aria-hidden="true" className="size-5" />
        </div>
        <div className="min-w-0">
          <h2 className="text-sm font-semibold text-[#e5e7eb]">{t('sidebar.users')}</h2>
          <p className="mt-0.5 text-xs text-[#818b98]">{t('profile.manageUsers')}</p>
        </div>
        <ChevronRight aria-hidden="true" className="ml-auto size-4 shrink-0 text-[#6b7280]" />
      </NavLink>

      <NavLink to="/contacts" className="flex min-h-[72px] items-center gap-3 rounded-xl border border-[#2b3640] bg-[#1e2731] px-4 py-3 transition-colors hover:bg-[#222c38]">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#10b981]/10 text-[#34d399]">
          <UserRound aria-hidden="true" className="size-5" />
        </div>
        <div className="min-w-0">
          <h2 className="text-sm font-semibold text-[#e5e7eb]">{t('sidebar.contacts')}</h2>
          <p className="mt-0.5 text-xs text-[#818b98]">{t('profile.manageContacts')}</p>
        </div>
        <ChevronRight aria-hidden="true" className="ml-auto size-4 shrink-0 text-[#6b7280]" />
      </NavLink>

      <section className="overflow-hidden rounded-xl border border-[#2b3640] bg-[#1e2731]">
        <h2 className="border-b border-white/[0.06] px-4 py-4 text-sm font-semibold text-[#e5e7eb]">
          {t('profile.settings')}
        </h2>

        <div className="px-4">
          <div className="flex min-h-[68px] items-center gap-3 border-b border-white/[0.06] px-3">
            <Sun aria-hidden="true" className="size-[18px] text-amber-500" />
            <span className="text-sm text-[#d1d5db]">{t('profile.darkMode')}</span>
            <div aria-hidden="true" className="ml-auto flex h-5 w-10 items-center justify-end rounded-full bg-[#5b8def] p-0.5">
              <span className="size-4 rounded-full bg-white shadow-sm" />
            </div>
          </div>

          <div className="py-3">
            <div className="mb-2 flex items-center gap-2 px-3 text-xs font-medium text-[#cbd5e1]">
              <Languages aria-hidden="true" className="size-4 text-[#5b8def]" />
              <span>{t('profile.language')}</span>
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {languages.map((language) => {
                const selected = i18n.resolvedLanguage === language.code

                return (
                  <button key={language.code} type="button" aria-pressed={selected} onClick={() => void i18n.changeLanguage(language.code)} className={`flex h-10 items-center justify-center gap-1.5 rounded-xl border text-xs font-medium transition-colors ${
                      selected ? 'border-[#5b8def] bg-[#233044] text-[#5b8def]' : 'border-[#2b3640] text-[#d1d5db] hover:bg-white/[0.03]'}`}>
                    <span className="text-[10px] font-semibold">{language.region}</span>
                    <span>{language.label}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      <button type="button" onClick={handleLogOut} className="flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#ef4444] text-sm font-medium text-[#ef4444] transition-colors hover:bg-[#ef4444]/[0.06]">
        <LogOut aria-hidden="true" className="size-4" />
        {t('sidebar.logout')}
      </button>
    </div>
  )
}
