'use client'

import { useState } from 'react'
import { Topbar } from '@/components/layout/topbar'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { SecurityEvent, securityEvents } from '@/lib/mock-data'
import { cn } from '@/lib/utils'
import { AlertTriangle, CheckCircle, Shield, Filter, ChevronDown, ChevronRight, Search } from 'lucide-react'
import { Input } from '@/components/ui/input'

const severityColors: Record<string, { variant: 'info' | 'outline' | 'warning' | 'destructive' | 'critical'; dot: string }> = {
  info: { variant: 'info', dot: 'bg-blue-500' },
  low: { variant: 'outline', dot: 'bg-gray-500' },
  medium: { variant: 'warning', dot: 'bg-amber-500' },
  high: { variant: 'destructive', dot: 'bg-red-500' },
  critical: { variant: 'critical', dot: 'bg-purple-500' },
}

const typeColors: Record<string, string> = {
  auth: 'bg-blue-500/10 text-blue-400',
  encryption: 'bg-green-500/10 text-green-400',
  access: 'bg-amber-500/10 text-amber-400',
  federation: 'bg-cyan-500/10 text-cyan-400',
  threat: 'bg-red-500/10 text-red-400',
  audit: 'bg-gray-500/10 text-gray-400',
}

export default function SecurityPage() {
  const [showResolved, setShowResolved] = useState(true)
  const [selectedType, setSelectedType] = useState<string | null>(null)
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')

  const types = [...new Set(securityEvents.map(e => e.type))]
  const filtered = securityEvents.filter(e => {
    if (!showResolved && e.resolved) return false
    if (selectedType && e.type !== selectedType) return false
    if (searchQuery && !e.description.toLowerCase().includes(searchQuery.toLowerCase()) && !e.actor.toLowerCase().includes(searchQuery.toLowerCase())) return false
    return true
  })

  return (
    <>
      <Topbar title="Security Events" encryption="Quantum-Ready" memberCount={securityEvents.filter(e => !e.resolved).length} />
      <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-thin">
        {/* Summary */}
        <div className="grid grid-cols-5 gap-3">
          {[
            { label: 'Critical', count: securityEvents.filter(e => e.severity === 'critical').length, color: 'text-purple-500', bg: 'bg-purple-500/10' },
            { label: 'High', count: securityEvents.filter(e => e.severity === 'high').length, color: 'text-red-500', bg: 'bg-red-500/10' },
            { label: 'Medium', count: securityEvents.filter(e => e.severity === 'medium').length, color: 'text-amber-500', bg: 'bg-amber-500/10' },
            { label: 'Low', count: securityEvents.filter(e => e.severity === 'low').length, color: 'text-gray-500', bg: 'bg-gray-500/10' },
            { label: 'Info', count: securityEvents.filter(e => e.severity === 'info').length, color: 'text-blue-500', bg: 'bg-blue-500/10' },
          ].map(s => (
            <Card key={s.label} className="bg-card border-border">
              <CardContent className="p-3 flex items-center gap-2">
                <div className={cn('h-8 w-8 rounded-lg flex items-center justify-center', s.bg)}>
                  <AlertTriangle className={cn('h-4 w-4', s.color)} />
                </div>
                <div>
                  <div className="text-[9px] text-muted-foreground uppercase tracking-wider">{s.label}</div>
                  <div className="text-lg font-bold font-mono">{s.count}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Filters */}
        <Card className="bg-card border-border">
          <CardContent className="p-3">
            <div className="flex items-center gap-2 flex-wrap">
              <Filter className="h-3.5 w-3.5 text-muted-foreground" />
              {types.map(t => (
                <button
                  key={t}
                  onClick={() => setSelectedType(selectedType === t ? null : t)}
                  className={cn('px-2 py-1 rounded text-[10px] font-medium border transition-colors capitalize', selectedType === t ? typeColors[t] : 'border-border text-muted-foreground hover:text-foreground')}
                >
                  {t}
                </button>
              ))}
              <div className="ml-auto flex items-center gap-2">
                <div className="relative w-40">
                  <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-3 w-3 text-muted-foreground" />
                  <Input
                    placeholder="Search events..."
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    className="h-7 pl-7 text-xs bg-muted border-0 rounded"
                  />
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="h-7 text-[10px] gap-1"
                  onClick={() => setShowResolved(!showResolved)}
                >
                  <CheckCircle className="h-3 w-3" />
                  {showResolved ? 'Hide Resolved' : 'Show All'}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Event list */}
        <div className="space-y-1">
          {filtered.map(evt => {
            const isExpanded = expandedId === evt.id
            const sev = severityColors[evt.severity]
            return (
              <Card key={evt.id} className="bg-card border-border hover:border-muted-foreground/20 transition-colors">
                <button
                  onClick={() => setExpandedId(isExpanded ? null : evt.id)}
                  className="w-full text-left"
                >
                  <CardContent className="p-3">
                    <div className="flex items-start gap-3">
                      <div className={cn('h-2.5 w-2.5 rounded-full mt-1 flex-shrink-0', sev.dot)} />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <span className="text-xs font-medium">{evt.description}</span>
                          <Badge variant={sev.variant} className="text-[8px] px-1.5 py-0 uppercase">{evt.severity}</Badge>
                          <Badge variant="outline" className={cn('text-[8px] px-1.5 py-0 capitalize', typeColors[evt.type])}>
                            {evt.type}
                          </Badge>
                          {evt.resolved ? (
                            <Badge variant="info" className="text-[8px] px-1.5 py-0">Resolved</Badge>
                          ) : (
                            <Badge variant="destructive" className="text-[8px] px-1.5 py-0">Active</Badge>
                          )}
                        </div>
                        <div className="flex items-center gap-3 text-[9px] text-muted-foreground">
                          <span>{evt.source}</span>
                          <span>{evt.timestamp.slice(11, 16)}Z · {evt.timestamp.slice(0, 10)}</span>
                          <span>Actor: {evt.actor}</span>
                          {isExpanded ? <ChevronDown className="h-3 w-3" /> : <ChevronRight className="h-3 w-3" />}
                        </div>
                      </div>
                    </div>
                    {isExpanded && (
                      <div className="mt-2 ml-5 p-2 rounded bg-muted/50 border border-border">
                        <div className="grid grid-cols-2 gap-2 text-[10px]">
                          <div><span className="text-muted-foreground">Event ID:</span> <span className="font-mono">{evt.id}</span></div>
                          <div><span className="text-muted-foreground">IP Address:</span> <span className="font-mono">{evt.ipAddress}</span></div>
                          <div><span className="text-muted-foreground">User Agent:</span> <span className="font-mono truncate">{evt.userAgent}</span></div>
                          <div><span className="text-muted-foreground">Resolved:</span> {evt.resolved ? `${evt.resolvedAt?.slice(11, 16)}Z` : 'No'}</div>
                        </div>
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


