'use client'

import { Topbar } from '@/components/layout/topbar'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { files } from '@/lib/mock-data'
import { cn } from '@/lib/utils'
import { FileText, FileJson, Lock, Download, Calendar, User, Hash } from 'lucide-react'

const typeIcons: Record<string, typeof FileText> = {
  document: FileText,
  data: FileJson,
}

const accessColors: Record<string, string> = {
  'public': 'bg-gray-500/10 text-gray-400',
  'internal': 'bg-blue-500/10 text-blue-400',
  'classified': 'bg-amber-500/10 text-amber-400',
  'secret': 'bg-red-500/10 text-red-400',
  'top-secret': 'bg-purple-500/10 text-purple-400',
}

export default function FilesPage() {
  return (
    <>
      <Topbar title="Files" encryption="AES-256" memberCount={files.length} />
      <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-thin">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-sm font-semibold">Secure Files</h2>
            <p className="text-[10px] text-muted-foreground">{files.length} files · Encrypted storage</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {files.map(file => {
            const Icon = typeIcons[file.type] || FileText
            return (
              <Card key={file.id} className="bg-card border-border hover:border-primary/30 transition-colors">
                <CardContent className="p-3">
                  <div className="flex items-start gap-3">
                    <div className="h-10 w-10 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                      <Icon className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="text-xs font-semibold truncate">{file.name}</div>
                          <div className="text-[9px] text-muted-foreground mt-0.5">{file.size}</div>
                        </div>
                        {file.encrypted && (
                          <div className="h-6 w-6 rounded bg-green-500/10 flex items-center justify-center flex-shrink-0">
                            <Lock className="h-3 w-3 text-green-500" />
                          </div>
                        )}
                      </div>
                      <div className="flex items-center gap-2 mt-2 flex-wrap">
                        <Badge variant="outline" className="text-[8px] px-1.5 py-0 gap-0.5">
                          <User className="h-2.5 w-2.5" />
                          {file.uploadedBy}
                        </Badge>
                        <Badge variant="outline" className="text-[8px] px-1.5 py-0 gap-0.5">
                          <Calendar className="h-2.5 w-2.5" />
                          {file.uploadedAt.slice(0, 10)}
                        </Badge>
                        <Badge variant="outline" className="text-[8px] px-1.5 py-0 gap-0.5">
                          <Hash className="h-2.5 w-2.5" />
                          {file.channel}
                        </Badge>
                        <Badge variant="outline" className="text-[8px] px-1.5 py-0 gap-0.5">
                          <Download className="h-2.5 w-2.5" />
                          {file.downloads}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-1.5 mt-1.5">
                        <span className={cn('px-1.5 py-0.5 rounded text-[8px] font-medium capitalize border', accessColors[file.accessLevel] || 'bg-muted text-muted-foreground')}>
                          {file.accessLevel}
                        </span>
                        {file.expiresAt && (
                          <span className="text-[8px] text-amber-500">Expires {file.expiresAt.slice(0, 10)}</span>
                        )}
                        <span className="text-[8px] font-mono text-muted-foreground ml-auto">{file.checksum.slice(0, 16)}...</span>
                      </div>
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


