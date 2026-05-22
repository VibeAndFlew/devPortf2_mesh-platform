'use client'

import { Topbar } from '@/components/layout/topbar'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { channels } from '@/lib/mock-data'
import { cn } from '@/lib/utils'
import { Hash, Lock, Users, Plus, Shield, Wifi } from 'lucide-react'

const categories = ['General', 'Operations', 'Secure']

const encBadge: Record<string, { label: string; variant: 'warning' | 'success' | 'critical' }> = {
  aes256: { label: 'AES-256', variant: 'warning' },
  e2ee: { label: 'E2EE', variant: 'success' },
  quantum: { label: 'Quantum', variant: 'critical' },
}

const typeColors: Record<string, string> = {
  public: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  private: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
  secure: 'bg-green-500/10 text-green-400 border-green-500/20',
  broadcast: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
}

export default function ChannelsPage() {
  return (
    <>
      <Topbar title="Channels" encryption="E2EE" memberCount={channels.length} />
      <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-sm font-semibold">All Channels</h2>
            <p className="text-[10px] text-muted-foreground">{channels.length} channels · Encrypted comms</p>
          </div>
          <Button size="sm" className="h-8 gap-1">
            <Plus className="h-3.5 w-3.5" />
            Create Channel
          </Button>
        </div>

        {categories.map(cat => {
          const catChannels = channels.filter(c => c.category === cat)
          return (
            <div key={cat}>
              <h3 className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground mb-2">{cat}</h3>
              <div className="grid grid-cols-2 gap-3">
                {catChannels.map(ch => (
                  <Card key={ch.id} className="bg-card border-border hover:border-primary/30 transition-colors">
                    <CardContent className="p-3">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div className={cn('h-8 w-8 rounded-lg flex items-center justify-center', typeColors[ch.type])}>
                            <Hash className="h-4 w-4" />
                          </div>
                          <div>
                            <div className="text-sm font-semibold">{ch.name}</div>
                            <div className="text-[10px] text-muted-foreground">{ch.description}</div>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <Badge variant={encBadge[ch.encryption].variant} className="text-[8px] px-1.5 py-0 gap-0.5">
                          <Lock className="h-2.5 w-2.5" />
                          {encBadge[ch.encryption].label}
                        </Badge>
                        <Badge variant="outline" className="text-[8px] px-1.5 py-0 gap-0.5">
                          <Users className="h-2.5 w-2.5" />
                          {ch.members}
                        </Badge>
                        <Badge variant="outline" className="text-[8px] px-1.5 py-0 gap-0.5">
                          <Wifi className="h-2.5 w-2.5 text-green-500" />
                          {ch.online}
                        </Badge>
                        <Badge variant="outline" className="text-[8px] px-1.5 py-0 border-0 bg-muted capitalize">
                          {ch.type}
                        </Badge>
                      </div>
                      {ch.pinned && (
                        <div className="mt-1.5 text-[9px] text-muted-foreground">
                          📌 {ch.topic}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </>
  )
}


