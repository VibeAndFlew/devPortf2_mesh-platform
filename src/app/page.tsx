'use client'

import { Topbar } from '@/components/layout/topbar'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { channels, federationNodes, securityEvents } from '@/lib/mock-data'
import { cn } from '@/lib/utils'
import { Activity, Users, Hash, Globe, Shield, AlertTriangle, Radio, Wifi, Server, ArrowUp, ArrowDown } from 'lucide-react'

const metrics = [
  { label: 'Active Channels', value: channels.filter(c => c.type !== 'broadcast').length, icon: Hash, change: '+2', positive: true },
  { label: 'Online Members', value: channels.reduce((sum, c) => sum + c.online, 0), icon: Users, change: '+12%', positive: true },
  { label: 'Federation Nodes', value: federationNodes.filter(n => n.status === 'online').length, icon: Globe, change: '-1', positive: false },
  { label: 'Messages Today', value: '14,892', icon: Radio, change: '+8%', positive: true },
  { label: 'Security Events', value: securityEvents.filter(e => !e.resolved).length, icon: AlertTriangle, change: '+3', positive: false },
  { label: 'Encryption Rate', value: '99.97%', icon: Shield, change: '+0.02%', positive: true },
]

const statusColors: Record<string, string> = {
  online: 'bg-green-500', syncing: 'bg-blue-500', offline: 'bg-gray-500', compromised: 'bg-red-500',
}

export default function Dashboard() {
  const unresolvedEvents = securityEvents.filter(e => !e.resolved).slice(0, 5)
  const activeNodes = federationNodes.filter(n => n.status === 'online' || n.status === 'syncing')
  const activeChannels = channels.filter(c => c.online > 0).slice(0, 6)

  return (
    <>
      <Topbar title="Mesh Network Dashboard" encryption="Quantum-Ready" memberCount={64} />
      <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin">
        {/* KPI Grid */}
        <div className="grid grid-cols-6 gap-3">
          {metrics.map(m => (
            <Card key={m.label} className="bg-card border-border">
              <CardContent className="p-3">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider">{m.label}</span>
                  <m.icon className="h-3.5 w-3.5 text-muted-foreground" />
                </div>
                <div className="text-xl font-bold font-mono">{m.value}</div>
                <div className={cn('flex items-center gap-0.5 text-[10px] mt-0.5', m.positive ? 'text-green-500' : 'text-red-500')}>
                  {m.positive ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />}
                  <span>{m.change} vs yesterday</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-4">
          {/* Recent Security Events */}
          <Card className="bg-card border-border col-span-1">
            <CardHeader className="p-3 pb-0">
              <CardTitle className="text-xs font-semibold flex items-center gap-2">
                <AlertTriangle className="h-3.5 w-3.5 text-red-500" />
                Recent Security Events
              </CardTitle>
              <CardDescription className="text-[10px]">{unresolvedEvents.length} unresolved</CardDescription>
            </CardHeader>
            <CardContent className="p-3 space-y-1.5">
              {unresolvedEvents.map(evt => (
                <div key={evt.id} className="flex items-start gap-2 p-1.5 rounded bg-muted/50">
                  <div className={cn('h-2 w-2 rounded-full mt-0.5 flex-shrink-0', {
                    'bg-red-500': evt.severity === 'critical',
                    'bg-amber-500': evt.severity === 'high',
                    'bg-yellow-500': evt.severity === 'medium',
                    'bg-blue-500': evt.severity === 'info',
                    'bg-gray-500': evt.severity === 'low',
                  })} />
                  <div className="min-w-0">
                    <div className="text-[10px] font-medium leading-tight truncate">{evt.description}</div>
                    <div className="text-[9px] text-muted-foreground">{evt.source} · {evt.timestamp.slice(11, 16)}Z</div>
                  </div>
                </div>
              ))}
              {unresolvedEvents.length === 0 && (
                <div className="text-[10px] text-muted-foreground text-center py-4">All clear. No unresolved events.</div>
              )}
            </CardContent>
          </Card>

          {/* Federation Status */}
          <Card className="bg-card border-border col-span-1">
            <CardHeader className="p-3 pb-0">
              <CardTitle className="text-xs font-semibold flex items-center gap-2">
                <Server className="h-3.5 w-3.5 text-blue-500" />
                Federation Status
              </CardTitle>
              <CardDescription className="text-[10px]">{activeNodes.length} active nodes</CardDescription>
            </CardHeader>
            <CardContent className="p-3 space-y-1.5">
              {federationNodes.map(node => (
                <div key={node.id} className="flex items-center gap-2 p-1.5 rounded bg-muted/50">
                  <div className={cn('h-2 w-2 rounded-full flex-shrink-0', statusColors[node.status])} />
                  <div className="flex-1 min-w-0">
                    <div className="text-[10px] font-medium">{node.name}</div>
                    <div className="text-[9px] text-muted-foreground">{node.region} · {node.latency}ms</div>
                  </div>
                  <Badge variant={node.status === 'online' ? 'success' : node.status === 'compromised' ? 'critical' : node.status === 'syncing' ? 'info' : 'outline'} className="text-[8px] px-1.5 py-0">
                    {node.status}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Active Channels */}
          <Card className="bg-card border-border col-span-1">
            <CardHeader className="p-3 pb-0">
              <CardTitle className="text-xs font-semibold flex items-center gap-2">
                <Wifi className="h-3.5 w-3.5 text-green-500" />
                Active Channels
              </CardTitle>
              <CardDescription className="text-[10px]">{activeChannels.length} with activity</CardDescription>
            </CardHeader>
            <CardContent className="p-3 space-y-1.5">
              {activeChannels.map(ch => (
                <div key={ch.id} className="flex items-center gap-2 p-1.5 rounded bg-muted/50">
                  <div className="flex-1 min-w-0">
                    <div className="text-[10px] font-medium">{ch.name}</div>
                    <div className="text-[9px] text-muted-foreground">{ch.topic.slice(0, 30)}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] font-mono text-green-500">{ch.online}</div>
                    <div className="text-[8px] text-muted-foreground">online</div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* System Health */}
        <Card className="bg-card border-border">
          <CardHeader className="p-3 pb-0">
            <CardTitle className="text-xs font-semibold flex items-center gap-2">
              <Activity className="h-3.5 w-3.5 text-primary" />
              System Health Check
            </CardTitle>
          </CardHeader>
          <CardContent className="p-3">
            <div className="grid grid-cols-4 gap-3">
              {[
                { label: 'Network Uptime', value: '99.87%', status: 'ok' },
                { label: 'Avg Latency', value: '18ms', status: 'ok' },
                { label: 'Packet Loss', value: '0.02%', status: 'ok' },
                { label: 'Node Sync', value: '4/6', status: 'warning' },
              ].map(h => (
                <div key={h.label} className="flex items-center gap-2 p-2 rounded bg-muted/50">
                  <div className={cn('h-2 w-2 rounded-full', h.status === 'ok' ? 'bg-green-500' : 'bg-amber-500')} />
                  <div>
                    <div className="text-[9px] text-muted-foreground">{h.label}</div>
                    <div className="text-xs font-mono font-bold">{h.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  )
}


