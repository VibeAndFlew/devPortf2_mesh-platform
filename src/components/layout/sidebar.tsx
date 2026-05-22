'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { channels } from '@/lib/mock-data'
import { Shield, Hash, Lock, Users, Radio, Settings, User, ChevronDown, Activity, Server, FileText, Building2, ScrollText, Globe, AlertTriangle } from 'lucide-react'

const categories = ['General', 'Operations', 'Secure']

const navItems = [
  { href: '/', label: 'Dashboard', icon: Activity },
  { href: '/channels', label: 'Channels', icon: Hash },
  { href: '/messages', label: 'Messages', icon: Radio },
  { href: '/federation', label: 'Federation', icon: Globe },
  { href: '/security', label: 'Security', icon: AlertTriangle },
  { href: '/files', label: 'Files', icon: FileText },
  { href: '/organizations', label: 'Orgs', icon: Building2 },
  { href: '/audit', label: 'Audit', icon: ScrollText },
]

export function Sidebar() {
  const pathname = usePathname()
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({
    General: true, Operations: true, Secure: true,
  })

  const toggleCategory = (cat: string) => {
    setExpandedCategories(prev => ({ ...prev, [cat]: !prev[cat] }))
  }

  const getEncIcon = (type: string) => {
    if (type === 'quantum') return <Lock className="h-3 w-3 text-purple-400" />
    if (type === 'e2ee') return <Lock className="h-3 w-3 text-green-400" />
    return <Lock className="h-3 w-3 text-yellow-500" />
  }

  return (
    <aside className="w-56 flex-shrink-0 border-r border-border bg-background flex flex-col h-screen">
      {/* Logo */}
      <div className="flex items-center gap-2 px-3 py-3 border-b border-border">
        <Shield className="h-5 w-5 text-green-500" />
        <span className="font-bold text-sm tracking-widest text-green-500">MESH</span>
        <span className="text-[10px] text-muted-foreground ml-auto font-mono">v3.2.1</span>
      </div>

      {/* Nav links */}
      <nav className="flex flex-col gap-0.5 px-2 py-2 border-b border-border">
        {navItems.map(item => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              'flex items-center gap-2 px-2 py-1.5 rounded text-xs font-medium transition-colors',
              pathname === item.href
                ? 'bg-primary/10 text-primary'
                : 'text-muted-foreground hover:text-foreground hover:bg-muted'
            )}
          >
            <item.icon className="h-3.5 w-3.5" />
            {item.label}
          </Link>
        ))}
      </nav>

      {/* Channel categories */}
      <div className="flex-1 overflow-y-auto scrollbar-thin px-2 py-2">
        <div className="flex items-center justify-between px-2 py-1 mb-1">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Channels</span>
          <Hash className="h-3 w-3 text-muted-foreground" />
        </div>
        {categories.map(cat => {
          const catChannels = channels.filter(c => c.category === cat)
          return (
            <div key={cat} className="mb-1">
              <button
                onClick={() => toggleCategory(cat)}
                className="flex items-center gap-1.5 w-full px-1.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground hover:text-foreground"
              >
                <ChevronDown className={cn('h-3 w-3 transition-transform', !expandedCategories[cat] && '-rotate-90')} />
                {cat}
                <span className="ml-auto text-[9px]">{catChannels.length}</span>
              </button>
              {expandedCategories[cat] && catChannels.map(ch => (
                <Link
                  key={ch.id}
                  href={`/messages?channel=${ch.id}`}
                  className="flex items-center gap-1.5 px-3 py-1 rounded text-xs text-muted-foreground hover:text-foreground hover:bg-muted group"
                >
                  <span className="relative">
                    <Hash className="h-3 w-3" />
                    {ch.online > 0 && (
                      <span className="absolute -top-0.5 -right-0.5 h-1.5 w-1.5 rounded-full bg-green-500" />
                    )}
                  </span>
                  <span className="truncate flex-1">{ch.name}</span>
                  {getEncIcon(ch.encryption)}
                  {ch.online > 0 && (
                    <span className="text-[9px] text-muted-foreground ml-auto">{ch.online}</span>
                  )}
                </Link>
              ))}
            </div>
          )
        })}
      </div>

      {/* User section */}
      <div className="border-t border-border px-3 py-2 flex items-center gap-2">
        <div className="relative">
          <div className="h-7 w-7 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold text-primary">
            VB
          </div>
          <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-green-500 border-2 border-background" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-xs font-medium truncate">Vibhanshu Buldeo</div>
          <div className="text-[9px] text-green-500">● Online</div>
        </div>
        <Link href="/profile" className="text-muted-foreground hover:text-foreground">
          <User className="h-3.5 w-3.5" />
        </Link>
        <Link href="/settings" className="text-muted-foreground hover:text-foreground">
          <Settings className="h-3.5 w-3.5" />
        </Link>
      </div>
    </aside>
  )
}
