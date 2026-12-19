import { useEffect, useState } from 'react'
import { Bell, Languages, Maximize2, Menu, Minimize2, RefreshCw } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'
import LanguageDialog from '@/components/LanguageDialog'
import { useStore } from '@/Store/Zustand'

export default function Header({ sidebarCollapsed, onToggleSidebar }: any) {
  const [languageOpen, setLanguageOpen] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [fullscreenError, setFullscreenError] = useState(false)
  const user = useStore((state: any) => state.user)
  const name = user?.name?.trim() ?? ''
  const image = name.charAt(0).toUpperCase()
  const { t } = useTranslation()

  useEffect(() => {
    const updateFullscreen = () => setIsFullscreen(Boolean(document.fullscreenElement))

    document.addEventListener('fullscreenchange', updateFullscreen)
    return () => document.removeEventListener('fullscreenchange', updateFullscreen)
  }, [])

  const toggleFullscreen = async () => {
    setFullscreenError(false)
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen()
      } else {
        await document.documentElement.requestFullscreen()
      }
    } catch (error) {
      console.error('Could not change fullscreen mode:', error)
      setFullscreenError(true)
    }
  }

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between bg-[#0c0f14] px-4 sm:px-6">
      <Button type="button" variant="ghost" size="icon" aria-label={t(sidebarCollapsed ? 'header.expandSidebar' : 'header.collapseSidebar')} aria-expanded={!sidebarCollapsed} onClick={onToggleSidebar} className="h-9 w-9 rounded-md bg-[#1a1f29] text-[#aeb6c2] aria-expanded:bg-[#1a1f29] aria-expanded:text-[#aeb6c2] hover:bg-[#222a37] hover:text-[#e5e7eb]">
        <Menu aria-hidden="true" className="size-5" />
      </Button>

      <div className="flex items-center gap-2 sm:gap-4">
        <div className="relative">
          <Button type="button" variant="ghost" size="icon" aria-label={t('header.language')} aria-expanded={languageOpen} onClick={() => setLanguageOpen((open) => !open)} className={`h-9 w-9 text-[#9ba4b1] hover:bg-[#1a1f29] hover:text-white ${
              languageOpen ? 'bg-[#1a1f29] text-white aria-expanded:bg-[#1a1f29] aria-expanded:text-white' : ''}`}>
            <Languages aria-hidden="true" className="size-[18px]" />
          </Button>
          <LanguageDialog open={languageOpen} onClose={() => setLanguageOpen(false)} />
        </div>

        <Button type="button" variant="ghost" size="icon" aria-label={t('header.pendingChanges', { number: 36 })} className="relative h-9 w-9 text-[#9ba4b1] hover:bg-[#1a1f29] hover:text-white">
          <RefreshCw aria-hidden="true" className="size-[18px]" />
          <span className="absolute -right-0.5 -top-0.5 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-[#14b8a6] px-1 text-[9px] font-semibold leading-none text-[#042f2e]">
            36
          </span>
        </Button>

        <Button type="button" variant="ghost" size="icon" aria-label={t('header.notifications', { number: 2 })} className="relative h-9 w-9 text-[#9ba4b1] hover:bg-[#1a1f29] hover:text-white">
          <Bell aria-hidden="true" className="size-[18px]" />
          <span className="absolute -right-0.5 -top-0.5 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-[#10b981] px-1 text-[9px] font-semibold leading-none text-[#052e24]">
            2
          </span>
        </Button>

        <div className="relative hidden sm:block">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label={t(isFullscreen ? 'header.exitFullscreen' : 'header.fullscreen')}
            aria-pressed={isFullscreen}
            onClick={() => void toggleFullscreen()}
            className="h-9 w-9 text-[#9ba4b1] hover:bg-[#1a1f29] hover:text-white"
          >
            {isFullscreen
              ? <Minimize2 aria-hidden="true" className="size-[18px]" />
              : <Maximize2 aria-hidden="true" className="size-[18px]" />}
          </Button>
          {fullscreenError && (
            <p role="alert" className="absolute right-0 top-full z-50 mt-2 w-52 rounded-lg border border-white/10 bg-[#1a1f29] p-3 text-xs text-[#e5e7eb] shadow-lg">
              {t('header.fullscreenError')}
            </p>
          )}
        </div>

        <div className="flex items-center gap-2">
          {name && <span className="hidden text-sm text-[#d1d5db] sm:block">{name}</span>}
          <div title={name} className="flex size-9 items-center justify-center rounded-full ...">
            {image}
          </div>
        </div>
      </div>
    </header>
  )
}
