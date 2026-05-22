'use client'

import { Topbar } from '@/components/layout/topbar'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { federationNodes } from '@/lib/mock-data'
import { cn } from '@/lib/utils'
import { Globe, Server, Activity, Wifi, Clock, Shield } from 'lucide-react'

const statusConfig: Record<string, { variant: 'success' | 'info' | 'outline' | 'critical'; color: string }> = {
  online: { variant: 'success', color: 'bg-green-500' },
  syncing: { variant: 'info', color: 'bg-blue-500' },
  offline: { variant: 'outline', color: 'bg-gray-500' },
  compromised: { variant: 'critical', color: 'bg-red-500' },
}

const regionColors: Record<string, string> = {
  'NA-East': 'bg-blue-500/10 text-blue-400',
  'NA-West': 'bg-indigo-500/10 text-indigo-400',
  'EU-West': 'bg-cyan-500/10 text-cyan-400',
  APAC: 'bg-amber-500/10 text-amber-400',
  SA: 'bg-green-500/10 text-green-400',
  AF: 'bg-red-500/10 text-red-400',
}

export default function FederationPage() {
  const online = federationNodes.filter(n => n.status === 'online').length
  const avgLatency = Math.round(federationNodes.filter(n => n.latency > 0).reduce((s, n) => s + n.latency, 0) / federationNodes.filter(n => n.latency > 0).length)
  const totalRelayed = federationNodes.reduce((s, n) => s + n.messagesRelayed, 0).toLocaleString()

  return (
    <>
      <Topbar title="Federation Network" encryption="Quantum-Ready" memberCount={federationNodes.length} />
      <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin">
        {/* Quick stats */}
        <div className="grid grid-cols-4 gap-3">
          {[
            { label: 'Online Nodes', value: `${online}/${federationNodes.length}`, icon: Server, color: 'text-green-500' },
            { label: 'Avg Latency', value: `${avgLatency}ms`, icon: Activity, color: 'text-blue-500' },
            { label: 'Avg Trust Level', value: '70.7%', icon: Shield, color: 'text-amber-500' },
            { label: 'Messages Relayed', value: totalRelayed, icon: Globe, color: 'text-cyan-500' },
          ].map(s => (
            <Card key={s.label} className="bg-card border-border">
              <CardContent className="p-3 flex items-center gap-3">
                <div className={cn('h-8 w-8 rounded-lg bg-muted flex items-center justify-center', s.color)}>
                  <s.icon className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-[9px] text-muted-foreground uppercase tracking-wider">{s.label}</div>
                  <div className="text-sm font-bold font-mono">{s.value}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Nodes Table */}
        <Card className="bg-card border-border">
          <CardHeader className="p-3 pb-0">
            <CardTitle className="text-xs font-semibold flex items-center gap-2">
              <Globe className="h-3.5 w-3.5 text-blue-500" />
              Federation Nodes
            </CardTitle>
            <CardDescription className="text-[10px]">Mesh network topology across 6 regions</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-border">
                    {['Node', 'Address', 'Status', 'Version', 'Uptime', 'Latency', 'Peers', 'Region', 'Trust'].map(h => (
                      <th key={h} className="text-left px-3 py-2 text-[9px] font-semibold uppercase tracking-wider text-muted-foreground">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {federationNodes.map(node => (
                    <tr key={node.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                      <td className="px-3 py-2 font-medium">{node.name}</td>
                      <td className="px-3 py-2 font-mono text-[10px] text-muted-foreground">{node.address}</td>
                      <td className="px-3 py-2">
                        <Badge variant={statusConfig[node.status].variant} className="text-[8px] px-1.5 py-0 gap-1">
                          <span className={cn('h-1.5 w-1.5 rounded-full', statusConfig[node.status].color)} />
                          {node.status}
                        </Badge>
                      </td>
                      <td className="px-3 py-2 font-mono">{node.version}</td>
                      <td className="px-3 py-2">{node.uptime}%</td>
                      <td className="px-3 py-2">{node.latency > 0 ? `${node.latency}ms` : '—'}</td>
                      <td className="px-3 py-2">{node.peers}</td>
                      <td className="px-3 py-2">
                        <span className={cn('px-1.5 py-0.5 rounded text-[9px]', regionColors[node.region] || 'bg-muted text-muted-foreground')}>
                          {node.region}
                        </span>
                      </td>
                      <td className="px-3 py-2">
                        <div className="flex items-center gap-2">
                          <Progress value={node.trustLevel} className="h-1.5 w-16" />
                          <span className="text-[10px] font-mono text-muted-foreground">{node.trustLevel}%</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Network topology overview */}
        <Card className="bg-card border-border">
          <CardHeader className="p-3 pb-0">
            <CardTitle className="text-xs font-semibold flex items-center gap-2">
              <Activity className="h-3.5 w-3.5 text-primary" />
              Network Topology Overview
            </CardTitle>
            <CardDescription className="text-[10px]">Node connectivity and sync status</CardDescription>
          </CardHeader>
          <CardContent className="p-3">
            <div className="grid grid-cols-3 gap-3">
              {federationNodes.filter(n => n.status === 'online' || n.status === 'syncing').map(node => (
                <div key={node.id} className="flex items-center gap-2 p-2 rounded bg-muted/50 border border-border">
                  <div className={cn('h-2.5 w-2.5 rounded-full', statusConfig[node.status].color)} />
                  <div className="flex-1">
                    <div className="text-[11px] font-medium">{node.name}</div>
                    <div className="text-[9px] text-muted-foreground">{node.peers} peers · {node.latency}ms</div>
                  </div>
                  <div className="text-[9px] text-muted-foreground font-mono">{node.lastSync.slice(11, 16)}Z</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  )
}


