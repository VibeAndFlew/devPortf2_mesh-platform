'use client'

import { Search, Shield, Users, Wifi } from 'lucide-react'
import { Input } from '@/components/ui/input'

interface TopbarProps {
  title: string
  encryption?: string
  memberCount?: number
}

export function Topbar({ title, encryption = 'E2EE | AES-256', memberCount }: TopbarProps) {
  return (
    <header className="h-11 flex items-center gap-3 px-4 border-b border-border bg-background flex-shrink-0">
      <div className="flex items-center gap-2 flex-1 min-w-0">
        <h1 className="text-sm font-semibold truncate">{title}</h1>
        <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-primary/5 border border-primary/20">
          <Shield className="h-3 w-3 text-primary" />
          <span className="text-[10px] font-mono text-primary">{encryption}</span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {memberCount !== undefined && (
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Users className="h-3.5 w-3.5" />
            <span>{memberCount}</span>
          </div>
        )}
        <div className="relative w-48">
          <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
          <Input
            placeholder="Search mesh..."
            className="h-7 pl-7 text-xs bg-muted border-0 rounded"
          />
        </div>
        <div className="flex items-center gap-1 text-[10px] text-green-500 font-mono">
          <Wifi className="h-3 w-3" />
          <span>ALL SECURE</span>
        </div>
      </div>
    </header>
  )
}
