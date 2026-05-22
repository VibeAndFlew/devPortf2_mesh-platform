'use client'

import { useState } from 'react'
import { Topbar } from '@/components/layout/topbar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { channels, getChannelMessages, getChannel } from '@/lib/mock-data'
import { cn } from '@/lib/utils'
import { Lock, Send, Reply, Paperclip, Check, CheckCheck, Clock, AlertCircle, Hash, Users } from 'lucide-react'

const statusIcons: Record<string, typeof Check> = {
  sent: Clock, delivered: Check, read: CheckCheck, failed: AlertCircle,
}

const statusColors: Record<string, string> = {
  sent: 'text-gray-500', delivered: 'text-blue-400', read: 'text-green-400', failed: 'text-red-500',
}

export default function MessagesPage() {
  const [activeChannelId, setActiveChannelId] = useState(channels[1].id)
  const [inputValue, setInputValue] = useState('')
  const activeChannel = getChannel(activeChannelId)
  const channelMessages = getChannelMessages(activeChannelId)

  return (
    <>
      <Topbar
        title={activeChannel ? `# ${activeChannel.name}` : 'Messages'}
        encryption={activeChannel?.encryption.toUpperCase()}
        memberCount={activeChannel?.members}
      />
      <div className="flex-1 flex overflow-hidden">
        {/* Channel list */}
        <div className="w-48 flex-shrink-0 border-r border-border overflow-y-auto scrollbar-thin">
          <div className="p-2">
            <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground mb-1 px-2">Channels</div>
            {channels.map(ch => {
              const msgs = getChannelMessages(ch.id)
              const unread = msgs.filter(m => m.status === 'delivered' || m.status === 'sent').length
              return (
                <button
                  key={ch.id}
                  onClick={() => setActiveChannelId(ch.id)}
                  className={`w-full flex items-center gap-2 px-2 py-1.5 rounded text-xs transition-colors ${
                    activeChannelId === ch.id ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                  }`}
                >
                  <Hash className="h-3 w-3 flex-shrink-0" />
                  <span className="truncate flex-1 text-left">{ch.name}</span>
                  {unread > 0 && (
                    <span className="bg-primary text-primary-foreground text-[8px] font-bold px-1.5 py-0.5 rounded-full">{unread}</span>
                  )}
                </button>
              )
            })}
          </div>
        </div>

        {/* Message area */}
        <div className="flex-1 flex flex-col min-w-0">
          <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-thin">
            {channelMessages.map(msg => {
              const StatusIcon = statusIcons[msg.status]
              return (
                <div key={msg.id} className="group flex gap-3 hover:bg-muted/30 rounded-lg p-2 -mx-2 transition-colors">
                  <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold text-primary flex-shrink-0">
                    {msg.senderAvatar || msg.sender[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-xs font-semibold">{msg.sender}</span>
                      <span className="text-[9px] text-muted-foreground">{msg.timestamp.slice(11, 16)}Z</span>
                      <Badge variant={msg.encryption === 'e2ee' ? 'success' : 'warning'} className="text-[7px] px-1 py-0 gap-0.5">
                        <Lock className="h-2 w-2" />
                        {msg.encryption}
                      </Badge>
                      <div className={cn('flex items-center gap-0.5', statusColors[msg.status])}>
                        <StatusIcon className="h-3 w-3" />
                      </div>
                      {msg.edited && <span className="text-[9px] text-muted-foreground">(edited)</span>}
                    </div>
                    {msg.replyTo && (
                      <div className="flex items-center gap-1.5 mb-1 px-2 py-1 rounded bg-muted/50 border-l-2 border-primary/30">
                        <Reply className="h-2.5 w-2.5 text-muted-foreground" />
                        <span className="text-[10px] text-muted-foreground truncate">Replying to message</span>
                      </div>
                    )}
                    <div className="text-xs leading-relaxed">{msg.content}</div>
                    {msg.attachments && msg.attachments.length > 0 && (
                      <div className="flex gap-2 mt-1.5">
                        {msg.attachments.map((att, i) => (
                          <div key={i} className="flex items-center gap-1.5 px-2 py-1 rounded bg-muted/50 border border-border text-[10px]">
                            <Paperclip className="h-3 w-3 text-muted-foreground" />
                            <span className="text-muted-foreground">{att.name}</span>
                            <span className="text-muted-foreground">({att.size})</span>
                            {att.encrypted && <Lock className="h-2.5 w-2.5 text-green-500" />}
                          </div>
                        ))}
                      </div>
                    )}
                    {msg.reactions && msg.reactions.length > 0 && (
                      <div className="flex gap-1.5 mt-1">
                        {msg.reactions.map((r, i) => (
                          <span key={i} className="flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-muted/50 text-[10px]">
                            {r.emoji} {r.count}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="opacity-0 group-hover:opacity-100 flex gap-1 transition-opacity">
                    <Button variant="ghost" size="icon" className="h-6 w-6"><Reply className="h-3 w-3" /></Button>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Input */}
          <div className="p-3 border-t border-border">
            <div className="flex items-center gap-2 bg-muted rounded-lg px-3 py-2">
              <Button variant="ghost" size="icon" className="h-7 w-7"><Paperclip className="h-4 w-4" /></Button>
              <Input
                value={inputValue}
                onChange={e => setInputValue(e.target.value)}
                placeholder="Type your secure message..."
                className="flex-1 h-7 border-0 bg-transparent text-xs focus-visible:ring-0 px-0"
              />
              <div className="flex items-center gap-1 text-[9px] text-muted-foreground font-mono">
                <Lock className="h-3 w-3 text-green-500" />
                E2EE
              </div>
              <Button size="icon" className="h-7 w-7" disabled={!inputValue.trim()}>
                <Send className="h-3.5 w-3.5" />
              </Button>
            </div>
            <div className="text-center text-[8px] text-muted-foreground mt-1">
              Messages are end-to-end encrypted · Mesh Protocol v3.2.1
            </div>
          </div>
        </div>
      </div>
    </>
  )
}


