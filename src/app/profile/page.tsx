'use client'

import { Topbar } from '@/components/layout/topbar'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import { currentUser } from '@/lib/mock-data'
import { Shield, Key, Monitor, Smartphone, Activity, Lock, CheckCircle, AlertTriangle, Fingerprint } from 'lucide-react'

export default function ProfilePage() {
  const user = currentUser

  return (
    <>
      <Topbar title="Profile" encryption="E2EE" />
      <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin">
        {/* User info */}
        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <div className="flex items-start gap-4">
              <div className="h-16 w-16 rounded-full bg-primary/20 flex items-center justify-center text-2xl font-bold text-primary flex-shrink-0">
                {user.callsign}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-bold">{user.name}</h2>
                  <Badge variant="success" className="text-[8px] px-1.5 py-0 gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-current" />
                    {user.status}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground">{user.rank} · {user.email}</p>
                <div className="flex items-center gap-2 mt-2">
                  <Badge variant="outline" className="text-[9px] px-1.5 py-0">Callsign: {user.callsign}</Badge>
                  <Badge variant="outline" className="text-[9px] px-1.5 py-0">PGP: {user.pgpKeyId}</Badge>
                </div>
              </div>
              {/* Security score */}
              <div className="flex flex-col items-center">
                <div className="text-3xl font-bold font-mono text-green-500">{user.securityScore}</div>
                <div className="text-[8px] text-muted-foreground uppercase tracking-wider">Security Score</div>
                <Progress value={user.securityScore} className="h-1 w-16 mt-1" />
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-2 gap-4">
          {/* Encryption keys */}
          <Card className="bg-card border-border">
            <CardHeader className="p-3 pb-0">
              <CardTitle className="text-xs font-semibold flex items-center gap-2">
                <Key className="h-3.5 w-3.5 text-green-500" />
                Encryption Keys
              </CardTitle>
            </CardHeader>
            <CardContent className="p-3 space-y-2">
              <div className="p-2 rounded bg-muted/50 text-[10px]">
                <div className="text-muted-foreground mb-0.5">Current Key Fingerprint</div>
                <div className="font-mono text-green-500">{user.encryptionKey}</div>
              </div>
              <div className="p-2 rounded bg-muted/50 text-[10px]">
                <div className="text-muted-foreground mb-0.5">PGP Key ID</div>
                <div className="font-mono">{user.pgpKeyId}</div>
              </div>
              <div className="flex items-center gap-1 text-[9px] text-muted-foreground">
                <CheckCircle className="h-3 w-3 text-green-500" />
                All keys verified · Last rotation: 2026-05-22
              </div>
            </CardContent>
          </Card>

          {/* 2FA & Auth */}
          <Card className="bg-card border-border">
            <CardHeader className="p-3 pb-0">
              <CardTitle className="text-xs font-semibold flex items-center gap-2">
                <Lock className="h-3.5 w-3.5 text-blue-500" />
                Authentication
              </CardTitle>
            </CardHeader>
            <CardContent className="p-3 space-y-2">
              <div className="flex items-center justify-between p-2 rounded bg-muted/50 text-xs">
                <span>Two-Factor Auth</span>
                {user.twoFactorEnabled ? (
                  <Badge variant="success" className="text-[8px] px-1.5 py-0">Enabled</Badge>
                ) : (
                  <Badge variant="destructive" className="text-[8px] px-1.5 py-0">Disabled</Badge>
                )}
              </div>
              <div className="flex items-center justify-between p-2 rounded bg-muted/50 text-xs">
                <span>Passkeys</span>
                <Badge variant="info" className="text-[8px] px-1.5 py-0">2 registered</Badge>
              </div>
              <div className="flex items-center justify-between p-2 rounded bg-muted/50 text-xs">
                <span>Session Timeout</span>
                <span className="text-muted-foreground text-[10px]">15 min</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Devices */}
        <Card className="bg-card border-border">
          <CardHeader className="p-3 pb-0">
            <CardTitle className="text-xs font-semibold flex items-center gap-2">
              <Monitor className="h-3.5 w-3.5 text-cyan-500" />
              Devices
            </CardTitle>
            <CardDescription className="text-[10px]">{user.devices.length} authorized devices</CardDescription>
          </CardHeader>
          <CardContent className="p-3 space-y-2">
            {user.devices.map((device, i) => (
              <div key={i} className="flex items-center gap-3 p-2 rounded bg-muted/50">
                <Smartphone className="h-4 w-4 text-muted-foreground" />
                <div className="flex-1">
                  <div className="text-xs font-medium">{device}</div>
                  <div className="text-[9px] text-muted-foreground">Last active: {user.sessions[i]?.lastActive.slice(11, 16)}Z</div>
                </div>
                <Badge variant="success" className="text-[8px] px-1.5 py-0">Active</Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Active sessions */}
        <Card className="bg-card border-border">
          <CardHeader className="p-3 pb-0">
            <CardTitle className="text-xs font-semibold flex items-center gap-2">
              <Activity className="h-3.5 w-3.5 text-green-500" />
              Active Sessions
            </CardTitle>
            <CardDescription className="text-[10px]">{user.sessions.length} active sessions</CardDescription>
          </CardHeader>
          <CardContent className="p-3">
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-border">
                    {['Device', 'Last Active', 'IP Address'].map(h => (
                      <th key={h} className="text-left px-2 py-1.5 text-[9px] font-semibold uppercase tracking-wider text-muted-foreground">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {user.sessions.map((s, i) => (
                    <tr key={i} className="border-b border-border">
                      <td className="px-2 py-1.5">{s.device}</td>
                      <td className="px-2 py-1.5 text-muted-foreground">{s.lastActive.slice(11, 16)}Z</td>
                      <td className="px-2 py-1.5 font-mono text-[10px] text-muted-foreground">{s.ip}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  )
}
