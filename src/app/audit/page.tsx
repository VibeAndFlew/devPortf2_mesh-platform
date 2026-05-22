'use client'

import { useState } from 'react'
import { Topbar } from '@/components/layout/topbar'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { securityEvents } from '@/lib/mock-data'
import { cn } from '@/lib/utils'
import { Search, Filter, ChevronDown, ChevronRight, Code } from 'lucide-react'

const typeColors: Record<string, string> = {
  auth: 'bg-blue-500/10 text-blue-400',
  encryption: 'bg-green-500/10 text-green-400',
  access: 'bg-amber-500/10 text-amber-400',
  federation: 'bg-cyan-500/10 text-cyan-400',
  threat: 'bg-red-500/10 text-red-400',
  audit: 'bg-gray-500/10 text-gray-400',
}

const severityColors: Record<string, string> = {
  info: 'bg-blue-500/10 text-blue-400',
  low: 'bg-gray-500/10 text-gray-400',
  medium: 'bg-amber-500/10 text-amber-400',
  high: 'bg-red-500/10 text-red-400',
  critical: 'bg-purple-500/10 text-purple-400',
}

export default function AuditPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [typeFilter, setTypeFilter] = useState<string>('all')
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest')
  const [expandedId, setExpandedId] = useState<string | null>(null)

  const filtered = securityEvents
    .filter(e => {
      if (typeFilter !== 'all' && e.type !== typeFilter) return false
      if (searchQuery && !e.description.toLowerCase().includes(searchQuery.toLowerCase()) && !e.actor.toLowerCase().includes(searchQuery.toLowerCase()) && !e.id.toLowerCase().includes(searchQuery.toLowerCase())) return false
      return true
    })
    .sort((a, b) => {
      const da = new Date(a.timestamp).getTime()
      const db = new Date(b.timestamp).getTime()
      return sortOrder === 'newest' ? db - da : da - db
    })

  return (
    <>
      <Topbar title="Audit Logs" encryption="E2EE" />
      <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-thin">
        <Card className="bg-card border-border">
          <CardContent className="p-3">
            <div className="flex items-center gap-2">
              <div className="relative flex-1 max-w-xs">
                <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                <Input
                  placeholder="Search logs by event, actor, ID..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="h-8 pl-7 text-xs"
                />
              </div>
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="h-8 w-32 text-xs">
                  <SelectValue placeholder="Filter type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all" className="text-xs">All Types</SelectItem>
                  {['auth', 'encryption', 'access', 'federation', 'threat', 'audit'].map(t => (
                    <SelectItem key={t} value={t} className="text-xs capitalize">{t}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={sortOrder} onValueChange={(v) => setSortOrder(v as 'newest' | 'oldest')}>
                <SelectTrigger className="h-8 w-32 text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="newest" className="text-xs">Newest First</SelectItem>
                  <SelectItem value="oldest" className="text-xs">Oldest First</SelectItem>
                </SelectContent>
              </Select>
              <span className="text-[10px] text-muted-foreground">{filtered.length} events</span>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-1">
          {filtered.map(evt => {
            const isExpanded = expandedId === evt.id
            return (
              <Card key={evt.id} className="bg-card border-border hover:border-muted-foreground/20 transition-colors">
                <button onClick={() => setExpandedId(isExpanded ? null : evt.id)} className="w-full text-left">
                  <CardContent className="p-2.5">
                    <div className="flex items-center gap-3">
                      <div className={cn('h-2 w-2 rounded-full flex-shrink-0', severityColors[evt.severity].split(' ')[0].replace('bg-', 'bg-'))} />
                      <Badge variant="outline" className={cn('text-[8px] px-1.5 py-0 capitalize w-20 text-center', typeColors[evt.type])}>
                        {evt.type}
                      </Badge>
                      <span className="text-xs flex-1 min-w-0 truncate">{evt.description}</span>
                      <span className="text-[9px] text-muted-foreground font-mono">{evt.timestamp.slice(11, 16)}Z</span>
                      <span className="text-[9px] text-muted-foreground font-mono">{evt.timestamp.slice(0, 10)}</span>
                      <Badge variant="outline" className={cn('text-[8px] px-1.5 py-0 capitalize', severityColors[evt.severity])}>
                        {evt.severity}
                      </Badge>
                      <span className="text-[9px] text-muted-foreground">{evt.actor}</span>
                      {isExpanded ? <ChevronDown className="h-3 w-3 text-muted-foreground" /> : <ChevronRight className="h-3 w-3 text-muted-foreground" />}
                    </div>
                    {isExpanded && (
                      <div className="mt-2 ml-[88px] p-2.5 rounded bg-muted/50 border border-border">
                        <div className="flex items-center gap-1 mb-2 text-[10px] text-muted-foreground">
                          <Code className="h-3 w-3" />
                          Event Detail — {evt.id}
                        </div>
                        <pre className="text-[9px] font-mono text-muted-foreground overflow-x-auto">
{JSON.stringify({
  id: evt.id,
  type: evt.type,
  severity: evt.severity,
  description: evt.description,
  source: evt.source,
  timestamp: evt.timestamp,
  actor: evt.actor,
  resolved: evt.resolved,
  resolvedAt: evt.resolvedAt || null,
  ipAddress: evt.ipAddress,
  userAgent: evt.userAgent,
}, null, 2)}
                        </pre>
                      </div>
                    )}
                  </CardContent>
                </button>
              </Card>
            )
          })}
        </div>
      </div>
    </>
  )
}


