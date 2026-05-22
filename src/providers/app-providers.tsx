'use client'

import { TooltipProvider } from '@/components/ui/tooltip'
import { createContext, useContext, useCallback, useState } from 'react'

interface AppState {
  sidebarOpen: boolean
  rightPanelOpen: boolean
  setSidebarOpen: (open: boolean) => void
  toggleSidebar: () => void
  setRightPanelOpen: (open: boolean) => void
  toggleRightPanel: () => void
}

const AppContext = createContext<AppState | undefined>(undefined)

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProviders')
  return ctx
}

export function AppProviders({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [rightPanelOpen, setRightPanelOpen] = useState(false)

  const toggleSidebar = useCallback(() => setSidebarOpen(prev => !prev), [])
  const toggleRightPanel = useCallback(() => setRightPanelOpen(prev => !prev), [])

  return (
    <AppContext.Provider value={{ sidebarOpen, rightPanelOpen, setSidebarOpen, toggleSidebar, setRightPanelOpen, toggleRightPanel }}>
      <TooltipProvider delayDuration={200}>
        {children}
      </TooltipProvider>
    </AppContext.Provider>
  )
}
