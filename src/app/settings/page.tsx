'use client'

import { Topbar } from '@/components/layout/topbar'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Shield, Key, Bell, Globe, Lock, User, CheckCircle, AlertTriangle } from 'lucide-react'

function Section({ title, desc, children }: { title: string; desc?: string; children: React.ReactNode }) {
  return (
    <div className="space-y-3">
      <div>
        <h3 className="text-sm font-semibold">{title}</h3>
        {desc && <p className="text-[10px] text-muted-foreground">{desc}</p>}
      </div>
      {children}
    </div>
  )
}

function SettingRow({ label, desc, children }: { label: string; desc?: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between py-2">
      <div>
        <div className="text-xs font-medium">{label}</div>
        {desc && <div className="text-[9px] text-muted-foreground">{desc}</div>}
      </div>
      <div className="flex items-center gap-2">{children}</div>
    </div>
  )
}

export default function SettingsPage() {
  return (
    <>
      <Topbar title="Settings" encryption="E2EE" />
      <div className="flex-1 overflow-y-auto p-4 scrollbar-thin">
        <Tabs defaultValue="account" className="max-w-2xl">
          <TabsList className="mb-4">
            <TabsTrigger value="account" className="text-xs gap-1"><User className="h-3.5 w-3.5" />Account</TabsTrigger>
            <TabsTrigger value="security" className="text-xs gap-1"><Shield className="h-3.5 w-3.5" />Security</TabsTrigger>
            <TabsTrigger value="encryption" className="text-xs gap-1"><Lock className="h-3.5 w-3.5" />Encryption</TabsTrigger>
            <TabsTrigger value="notifications" className="text-xs gap-1"><Bell className="h-3.5 w-3.5" />Notifications</TabsTrigger>
            <TabsTrigger value="federation" className="text-xs gap-1"><Globe className="h-3.5 w-3.5" />Federation</TabsTrigger>
            <TabsTrigger value="compliance" className="text-xs gap-1"><CheckCircle className="h-3.5 w-3.5" />Compliance</TabsTrigger>
          </TabsList>

          <TabsContent value="account" className="space-y-4">
            <Card className="bg-card border-border">
              <CardContent className="p-4 space-y-3">
                <Section title="Profile Information">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <Label className="text-[10px]">Callsign</Label>
                      <Input defaultValue="VB" className="h-8 text-xs" />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[10px]">Display Name</Label>
                      <Input defaultValue="Vibhanshu Buldeo" className="h-8 text-xs" />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[10px]">Email</Label>
                      <Input defaultValue="v.buldeo@mesh-secure.io" className="h-8 text-xs" />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[10px]">Organization</Label>
                      <Input defaultValue="Buldeo Secure Communications" className="h-8 text-xs" />
                    </div>
                  </div>
                </Section>
                <Separator />
                <SettingRow label="Status" desc="Set your availability on the mesh">
                  <select className="h-8 rounded border border-input bg-transparent text-xs px-2">
                    <option>Online</option>
                    <option>Busy</option>
                    <option>Away</option>
                    <option>Offline</option>
                  </select>
                </SettingRow>
                <div className="flex justify-end">
                  <Button size="sm" className="h-8 text-xs">Save Changes</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="security" className="space-y-4">
            <Card className="bg-card border-border">
              <CardContent className="p-4 space-y-3">
                <Section title="Authentication">
                  <SettingRow label="Two-Factor Authentication" desc="Require 2FA for all sessions">
                    <Switch defaultChecked />
                  </SettingRow>
                  <SettingRow label="Session Timeout" desc="Auto-lock after inactivity">
                    <select className="h-8 rounded border border-input bg-transparent text-xs px-2">
                      <option>5 minutes</option>
                      <option>15 minutes</option>
                      <option>30 minutes</option>
                      <option>1 hour</option>
                    </select>
                  </SettingRow>
                  <SettingRow label="Login Alerts" desc="Notify on new device login">
                    <Switch defaultChecked />
                  </SettingRow>
                </Section>
                <Separator />
                <Section title="Access Control">
                  <SettingRow label="Key Access Requests" desc="Require manual approval for key access">
                    <Switch defaultChecked />
                  </SettingRow>
                  <SettingRow label="Audit Logging" desc="Record all administrative actions">
                    <Switch defaultChecked />
                  </SettingRow>
                </Section>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="encryption" className="space-y-4">
            <Card className="bg-card border-border">
              <CardContent className="p-4 space-y-3">
                <Section title="Encryption Settings" desc="Configure cryptographic protocols">
                  <SettingRow label="End-to-End Encryption" desc="Enable E2EE for all private channels">
                    <Switch defaultChecked />
                  </SettingRow>
                  <SettingRow label="Quantum-Safe Mode" desc="Enable ML-KEM-1024 post-quantum encryption">
                    <Switch defaultChecked />
                  </SettingRow>
                  <SettingRow label="Message Encryption" desc="Default encryption for new messages">
                    <select className="h-8 rounded border border-input bg-transparent text-xs px-2">
                      <option>E2EE (AES-256-GCM)</option>
                      <option>Quantum (ML-KEM-1024)</option>
                      <option>Standard (AES-256-CBC)</option>
                    </select>
                  </SettingRow>
                </Section>
                <Separator />
                <Section title="Key Management">
                  <div className="flex items-center gap-3 p-2 rounded bg-muted/50">
                    <Key className="h-4 w-4 text-green-500" />
                    <div className="flex-1 text-xs">
                      <div>Current Key Fingerprint</div>
                      <div className="font-mono text-[10px] text-muted-foreground">A3:F1:9C:42:7E:B8:D0:11</div>
                    </div>
                    <Button variant="outline" size="sm" className="h-7 text-[10px]">Rotate Keys</Button>
                  </div>
                </Section>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="notifications" className="space-y-4">
            <Card className="bg-card border-border">
              <CardContent className="p-4 space-y-3">
                <Section title="Notification Preferences">
                  <SettingRow label="Message Alerts" desc="Notify on new messages">
                    <Switch defaultChecked />
                  </SettingRow>
                  <SettingRow label="Security Alerts" desc="Critical security event notifications">
                    <Switch defaultChecked />
                  </SettingRow>
                  <SettingRow label="Federation Updates" desc="Node status change alerts">
                    <Switch defaultChecked />
                  </SettingRow>
                  <SettingRow label="Key Rotation Alerts" desc="Encryption key lifecycle notifications">
                    <Switch defaultChecked />
                  </SettingRow>
                  <SettingRow label="Sound" desc="Play sound on notifications">
                    <Switch />
                  </SettingRow>
                </Section>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="federation" className="space-y-4">
            <Card className="bg-card border-border">
              <CardContent className="p-4 space-y-3">
                <Section title="Federation Configuration">
                  <SettingRow label="Auto-Sync" desc="Automatically sync with federation nodes">
                    <Switch defaultChecked />
                  </SettingRow>
                  <SettingRow label="Peer Discovery" desc="Enable automatic peer discovery">
                    <Switch defaultChecked />
                  </SettingRow>
                  <SettingRow label="Max Peers" desc="Maximum number of federation peers">
                    <select className="h-8 rounded border border-input bg-transparent text-xs px-2">
                      <option>8</option>
                      <option>16</option>
                      <option>32</option>
                      <option>64</option>
                    </select>
                  </SettingRow>
                </Section>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="compliance" className="space-y-4">
            <Card className="bg-card border-border">
              <CardContent className="p-4 space-y-3">
                <Section title="Compliance & Audit">
                  <SettingRow label="Audit Log Retention" desc="How long to retain audit logs">
                    <select className="h-8 rounded border border-input bg-transparent text-xs px-2">
                      <option>30 days</option>
                      <option>90 days</option>
                      <option>1 year</option>
                      <option>Indefinite</option>
                    </select>
                  </SettingRow>
                  <SettingRow label="Compliance Reporting" desc="Auto-generate compliance reports">
                    <Switch defaultChecked />
                  </SettingRow>
                  <SettingRow label="Data Sovereignty" desc="Enforce local data storage policies">
                    <Switch defaultChecked />
                  </SettingRow>
                </Section>
                <Separator />
                <div className="flex items-center gap-2 text-xs">
                  <AlertTriangle className="h-3.5 w-3.5 text-amber-500" />
                  <span className="text-muted-foreground">Last compliance audit: 2026-05-21</span>
                  <Badge variant="success" className="text-[8px] px-1.5 py-0 ml-auto">Compliant</Badge>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </>
  )
}
