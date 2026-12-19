import { useEffect, useState } from 'react'
import { ArrowDownLeft, ArrowUpRight, CircleDollarSign, Plus } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'
import I_Owe from '@/components/I_Owe'
import type { DebtDirection } from '@/Schema/Shema'
import { Outlet } from 'react-router-dom'
import Header from './Header'
import SideBar from './SideBar'
import { useStore } from '@/Store/Zustand'

export default function Layout() {
  const { t } = useTranslation()
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [debtDirection, setDebtDirection] = useState<DebtDirection | null>(null)
  const user = useStore((state: any) => state.user)
  const getUser = useStore((state: any) => state.getUser)

  useEffect(() => {
    if(!user) void getUser()
  }, [user, getUser])

  return (
    <div className="flex min-h-screen w-full overflow-x-hidden bg-[#0c0f14] text-[#f3f4f6]">
      <SideBar collapsed={sidebarCollapsed} />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header sidebarCollapsed={sidebarCollapsed} onToggleSidebar={() => setSidebarCollapsed((collapsed) => !collapsed)}/>
        <main className="min-h-0 flex-1 overflow-y-auto px-4 pb-8 pt-2 sm:px-6">
          <Outlet />
        </main>
      </div>

      <div className="group fixed bottom-6 right-6 z-40">
        <div role="menu" aria-label={t('debtsPage.addDebt')} className="invisible absolute bottom-full right-0 mb-3 flex flex-col items-end gap-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
          <button type="button" role="menuitem" onClick={() => setDebtDirection('i_owe_them')} className="group/item flex items-center gap-4 rounded-full transition-transform duration-200 hover:-translate-x-1 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5b8def]">
            <span className="rounded-xl bg-[#1e2731] px-5 py-2 text-sm font-medium text-[#d1d5db] shadow-lg transition-colors duration-200 group-hover/item:bg-[#2b3640] group-hover/item:text-white">
              {t('debtsPage.iOwe')}
            </span>
            <span className="relative flex size-14 items-center justify-center rounded-full bg-[#1e2731] shadow-lg transition-transform duration-200 group-hover/item:scale-110">
              <CircleDollarSign aria-hidden="true" className="size-5 text-[#ef3038]" />
              <ArrowUpRight aria-hidden="true" className="absolute right-3 top-3 size-3 text-[#ef3038]" />
            </span>
          </button>
          <button type="button" role="menuitem" onClick={() => setDebtDirection('they_owe_me')} className="group/item flex items-center gap-4 rounded-full transition-transform duration-200 hover:-translate-x-1 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5b8def]">
            <span className="rounded-xl bg-[#1e2731] px-5 py-2 text-sm font-medium text-[#d1d5db] shadow-lg transition-colors duration-200 group-hover/item:bg-[#2b3640] group-hover/item:text-white">
              {t('debtsPage.owesMe')}
            </span>
            <span className="relative flex size-14 items-center justify-center rounded-full bg-[#1e2731] shadow-lg transition-transform duration-200 group-hover/item:scale-110">
              <CircleDollarSign aria-hidden="true" className="size-5 text-[#24b58a]" />
              <ArrowDownLeft aria-hidden="true" className="absolute right-3 top-3 size-3 text-[#24b58a]" />
            </span>
          </button>
        </div>
        <Button type="button" size="icon" aria-label={t('debtsPage.addDebt')} aria-haspopup="menu" className="h-14 w-14 rounded-full bg-[#5b8def] text-white shadow-[0_8px_24px_rgba(91,141,239,0.28)] hover:bg-[#6294f5]">
          <Plus aria-hidden="true" className="size-6" />
        </Button>
      </div>


      <I_Owe key={debtDirection ?? 'closed'} open={debtDirection !== null} direction={debtDirection ?? 'i_owe_them'} onClose={() => setDebtDirection(null)}/>
    </div>
  )
}
