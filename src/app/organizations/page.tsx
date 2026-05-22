'use client'

import { Topbar } from '@/components/layout/topbar'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { organizations } from '@/lib/mock-data'
import { cn } from '@/lib/utils'
import { Building2, Users, Hash, Shield, Globe, Database, CheckCircle, AlertTriangle, Lock } from 'lucide-react'

const tierConfig: Record<string, { label: string; variant: 'warning' | 'info' | 'outline' | 'success'; icon: typeof Shield }> = {
  sovereign: { label: 'Sovereign', variant: 'warning', icon: Shield },
  enterprise: { label: 'Enterprise', variant: 'info', icon: Building2 },
  government: { label: 'Government', variant: 'outline', icon: Globe },
  military: { label: 'Military', variant: 'success', icon: Shield },
}

const securityColors: Record<string, string> = {
  standard: 'bg-blue-500/10 text-blue-400',
  enhanced: 'bg-amber-500/10 text-amber-400',
  maximum: 'bg-red-500/10 text-red-400',
}

const statusColors: Record<string, string> = {
  active: 'bg-green-500/10 text-green-400',
  locked: 'bg-red-500/10 text-red-400',
  audit: 'bg-amber-500/10 text-amber-400',
}

export default function OrganizationsPage() {
  return (
    <>
      <Topbar title="Organizations" encryption="E2EE" memberCount={organizations.length} />
      <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-sm font-semibold">Mesh Organizations</h2>
            <p className="text-[10px] text-muted-foreground">{organizations.length} organizations · Sovereign network</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {organizations.map(org => {
            const TierIcon = tierConfig[org.tier].icon
            return (
              <Card key={org.id} className="bg-card border-border">
                <CardHeader className="p-3 pb-2">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2">
                      <div className="h-10 w-10 rounded-lg bg-muted flex items-center justify-center">
                        <TierIcon className="h-5 w-5 text-muted-foreground" />
                      </div>
                      <div>
                        <CardTitle className="text-sm font-semibold">{org.name}</CardTitle>
                        <CardDescription className="text-[10px]">{org.description}</CardDescription>
                      </div>
                    </div>
                    <Badge variant={tierConfig[org.tier].variant} className="text-[8px] px-1.5 py-0 capitalize">
                      {org.tier}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="p-3 pt-0 space-y-3">
                  {/* Stats */}
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1 text-[10px]">
                      <Users className="h-3 w-3 text-muted-foreground" />
                      <span className="font-medium">{org.members}</span>
                      <span className="text-muted-foreground">members</span>
                    </div>
                    <div className="flex items-center gap-1 text-[10px]">
                      <Hash className="h-3 w-3 text-muted-foreground" />
                      <span className="font-medium">{org.channels}</span>
                      <span className="text-muted-foreground">channels</span>
                    </div>
                    <div className="flex items-center gap-1 text-[10px]">
                      <Database className="h-3 w-3 text-muted-foreground" />
                      <span className="font-medium">{org.storage}</span>
                    </div>
                  </div>

                  {/* Security & Status */}
                  <div className="flex items-center gap-2 flex-wrap">
                    <Badge variant="outline" className={cn('text-[8px] px-1.5 py-0 gap-0.5', securityColors[org.securityLevel])}>
                      <Lock className="h-2.5 w-2.5" />
                      {org.securityLevel}
                    </Badge>
                    <Badge variant="outline" className={cn('text-[8px] px-1.5 py-0 gap-0.5 capitalize', statusColors[org.status])}>
                      {org.status === 'active' ? <CheckCircle className="h-2.5 w-2.5" /> : <AlertTriangle className="h-2.5 w-2.5" />}
                      {org.status}
                    </Badge>
                    <span className="text-[9px] text-muted-foreground">Created {org.createdAt.slice(0, 10)}</span>
                  </div>

                  {/* Federation & Compliance */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <Globe className="h-3 w-3 text-muted-foreground" />
                      <span className="text-[9px] text-muted-foreground">{org.federation.length} federation nodes</span>
                    </div>
                    <div className="flex items-center gap-1">
                      {org.compliance.map(c => (
                        <Badge key={c} variant="outline" className="text-[7px] px-1 py-0">{c}</Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </>
  )
}


