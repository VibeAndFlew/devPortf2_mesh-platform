export interface Channel {
  id: string; name: string; description: string; type: 'public' | 'private' | 'secure' | 'broadcast';
  members: number; online: number; topic: string; encryption: 'aes256' | 'e2ee' | 'quantum';
  createdAt: string; owner: string; pinned: boolean; category: string;
  messages: number; lastActivity: string;
}

export interface Message {
  id: string; channelId: string; sender: string; senderAvatar: string; content: string;
  timestamp: string; edited: boolean; deleted: boolean; replyTo?: string;
  attachments?: { name: string; type: string; size: string; encrypted: boolean }[];
  reactions?: { emoji: string; count: number; users: string[] }[];
  encryption: 'e2ee' | 'aes256' | 'quantum'; status: 'sent' | 'delivered' | 'read' | 'failed';
}

export interface Organization {
  id: string; name: string; description: string; tier: 'sovereign' | 'enterprise' | 'government' | 'military';
  members: number; channels: number; storage: string; status: 'active' | 'locked' | 'audit';
  createdBy: string; createdAt: string; securityLevel: 'standard' | 'enhanced' | 'maximum';
  federation: string[]; compliance: string[];
}

export interface FederationNode {
  id: string; name: string; address: string; status: 'online' | 'syncing' | 'offline' | 'compromised';
  version: string; uptime: number; latency: number; peers: number; messagesRelayed: number;
  lastSync: string; region: string; certificate: string; trustLevel: number;
}

export interface SecurityEvent {
  id: string; type: 'auth' | 'encryption' | 'access' | 'federation' | 'threat' | 'audit';
  severity: 'info' | 'low' | 'medium' | 'high' | 'critical';
  description: string; source: string; timestamp: string; actor: string;
  resolved: boolean; resolvedAt?: string; ipAddress: string; userAgent: string;
}

export interface FileItem {
  id: string; name: string; type: string; size: string; uploadedBy: string;
  uploadedAt: string; channel: string; encrypted: boolean; downloads: number;
  expiresAt?: string; checksum: string; accessLevel: string;
}

export const channels: Channel[] = [
  { id: 'ch-001', name: 'general', description: 'General operational comms', type: 'public', members: 47, online: 23, topic: 'General coordination', encryption: 'e2ee', createdAt: '2025-01-15T08:00:00Z', owner: 'OpCenter', pinned: true, category: 'General', messages: 14892, lastActivity: '2026-05-22T10:30:00Z' },
  { id: 'ch-002', name: 'operations', description: 'Real-time tactical operations', type: 'secure', members: 31, online: 18, topic: 'Active Ops: Nightshade', encryption: 'e2ee', createdAt: '2025-02-01T09:00:00Z', owner: 'OpCenter', pinned: true, category: 'Operations', messages: 7654, lastActivity: '2026-05-22T10:28:00Z' },
  { id: 'ch-003', name: 'intel', description: 'Intelligence briefings & analysis', type: 'secure', members: 22, online: 12, topic: 'SIGINT summary', encryption: 'quantum', createdAt: '2025-03-10T10:00:00Z', owner: 'IntelDir', pinned: true, category: 'Operations', messages: 4321, lastActivity: '2026-05-22T10:25:00Z' },
  { id: 'ch-004', name: 'secure-comms', description: 'E2EE encrypted channel for sensitive coordination', type: 'private', members: 8, online: 6, topic: 'Eyes only', encryption: 'e2ee', createdAt: '2025-04-01T12:00:00Z', owner: 'SecOff', pinned: true, category: 'Secure', messages: 2109, lastActivity: '2026-05-22T10:20:00Z' },
  { id: 'ch-005', name: 'broadcast', description: 'Network-wide announcements', type: 'broadcast', members: 64, online: 41, topic: 'Mesh status', encryption: 'aes256', createdAt: '2025-01-20T07:00:00Z', owner: 'OpCenter', pinned: false, category: 'General', messages: 876, lastActivity: '2026-05-22T09:00:00Z' },
  { id: 'ch-006', name: 'engineering', description: 'Mesh protocol & infrastructure', type: 'public', members: 19, online: 9, topic: 'Node v3.2.1 rollout', encryption: 'aes256', createdAt: '2025-05-15T14:00:00Z', owner: 'EngLead', pinned: false, category: 'Operations', messages: 5678, lastActivity: '2026-05-22T08:45:00Z' },
  { id: 'ch-007', name: 'crypto-ops', description: 'Cryptographic key management & verification', type: 'secure', members: 12, online: 7, topic: 'Key rotation cycle', encryption: 'quantum', createdAt: '2025-06-01T16:00:00Z', owner: 'CryptOff', pinned: false, category: 'Secure', messages: 3456, lastActivity: '2026-05-22T10:15:00Z' },
  { id: 'ch-008', name: 'logistics', description: 'Resource management & deployment', type: 'public', members: 26, online: 14, topic: 'Supply chain', encryption: 'aes256', createdAt: '2025-07-01T11:00:00Z', owner: 'LogOff', pinned: false, category: 'General', messages: 2987, lastActivity: '2026-05-21T22:00:00Z' },
];

const avatars = ['CO', 'XO', 'NCO', 'SIG', 'INT', 'OPS', 'ENG', 'MED', 'LOG'];

export const messages: Message[] = [
  { id: 'msg-001', channelId: 'ch-001', sender: 'OpCenter', senderAvatar: avatars[0], content: 'SITREP: All nodes nominal. Mesh network at 98.7% uptime this quarter. Proceed with standard ops.', timestamp: '2026-05-22T10:30:00Z', edited: false, deleted: false, reactions: [{ emoji: '✓', count: 3, users: ['CO', 'XO', 'NCO'] }], encryption: 'e2ee', status: 'read' },
  { id: 'msg-002', channelId: 'ch-001', sender: 'SIG', senderAvatar: avatars[4], content: 'Confirming. Node-07 reports packet loss at 0.02%. Within acceptable thresholds.', timestamp: '2026-05-22T10:28:00Z', edited: false, deleted: false, replyTo: 'msg-001', encryption: 'e2ee', status: 'read' },
  { id: 'msg-003', channelId: 'ch-001', sender: 'NCO', senderAvatar: avatars[2], content: 'All teams accounted. Shift change at 1800Z. Code: VICTOR.', timestamp: '2026-05-22T10:25:00Z', edited: false, deleted: false, encryption: 'e2ee', status: 'read' },
  { id: 'msg-004', channelId: 'ch-002', sender: 'OPS', senderAvatar: avatars[5], content: '⚠️ OPERATION NIGHTSHADE — Phase 2 authorized. All units confirm readiness. Encryption at E2EE-256.', timestamp: '2026-05-22T10:28:00Z', edited: false, deleted: false, reactions: [{ emoji: '✓', count: 5, users: ['CO', 'XO', 'SIG', 'INT', 'ENG'] }], encryption: 'e2ee', status: 'read' },
  { id: 'msg-005', channelId: 'ch-002', sender: 'XO', senderAvatar: avatars[1], content: 'Alpha squad ready. Holding position at grid 47-NE. Awaiting go order.', timestamp: '2026-05-22T10:26:00Z', edited: false, deleted: false, replyTo: 'msg-004', encryption: 'e2ee', status: 'read' },
  { id: 'msg-006', channelId: 'ch-002', sender: 'SIG', senderAvatar: avatars[4], content: 'Comms relay at Tower-3 operational. Frequency hopping enabled. No SIGINT detected.', timestamp: '2026-05-22T10:24:00Z', edited: false, deleted: false, encryption: 'e2ee', status: 'read' },
  { id: 'msg-007', channelId: 'ch-003', sender: 'INT', senderAvatar: avatars[5], content: 'INTSUM: Detected anomalous traffic pattern on subnet 10.0.87.0/24. Possible reconnaissance scan. Flagging for analysis.', timestamp: '2026-05-22T10:25:00Z', edited: false, deleted: false, reactions: [{ emoji: '🔍', count: 2, users: ['CO', 'OPS'] }], encryption: 'quantum', status: 'read' },
  { id: 'msg-008', channelId: 'ch-003', sender: 'CO', senderAvatar: avatars[0], content: 'Acknowledged. Cross-reference with known threat signatures. Initiate passive countermeasure.', timestamp: '2026-05-22T10:22:00Z', edited: false, deleted: false, replyTo: 'msg-007', encryption: 'quantum', status: 'read' },
  { id: 'msg-009', channelId: 'ch-003', sender: 'INT', senderAvatar: avatars[5], content: 'Source traced to relay node in AS-399471. Likely spoofed. Continuing monitoring.', timestamp: '2026-05-22T10:18:00Z', edited: false, deleted: false, encryption: 'quantum', status: 'read' },
  { id: 'msg-010', channelId: 'ch-004', sender: 'SecOff', senderAvatar: avatars[2], content: 'KEY CEREMONY: Quarterly key rotation commencing. All authorized personnel verify new key signatures.', timestamp: '2026-05-22T10:20:00Z', edited: false, deleted: false, reactions: [{ emoji: '🔑', count: 4, users: ['CO', 'XO', 'SIG', 'ENG'] }], encryption: 'e2ee', status: 'read' },
  { id: 'msg-011', channelId: 'ch-004', sender: 'CO', senderAvatar: avatars[0], content: 'Key verified. Fingerprint: A3:F1:9C:42:7E:B8:D0:11. Confirm.', timestamp: '2026-05-22T10:15:00Z', edited: false, deleted: false, replyTo: 'msg-010', encryption: 'e2ee', status: 'read' },
  { id: 'msg-012', channelId: 'ch-004', sender: 'SIG', senderAvatar: avatars[4], content: 'Confirmed. All E2EE channels re-keyed. Old keys revoked as of 1000Z.', timestamp: '2026-05-22T10:12:00Z', edited: false, deleted: false, encryption: 'e2ee', status: 'read' },
  { id: 'msg-013', channelId: 'ch-001', sender: 'LOG', senderAvatar: avatars[7], content: 'Supply resupply window: 1400-1600Z at depot Delta. Requesting escort.', timestamp: '2026-05-22T10:10:00Z', edited: false, deleted: false, encryption: 'e2ee', status: 'delivered' },
  { id: 'msg-014', channelId: 'ch-001', sender: 'OPS', senderAvatar: avatars[5], content: 'Escort approved. Bravo team assigned. Pickup at grid 23-SE.', timestamp: '2026-05-22T10:08:00Z', edited: false, deleted: false, replyTo: 'msg-013', encryption: 'e2ee', status: 'delivered' },
  { id: 'msg-015', channelId: 'ch-005', sender: 'OpCenter', senderAvatar: avatars[0], content: '📢 ALL HANDS: Mesh maintenance window 0200-0400Z. Expect 15min downtime. Update clients to v3.2.1.', timestamp: '2026-05-22T09:00:00Z', edited: false, deleted: false, attachments: [{ name: 'mesh-v3.2.1-release-notes.asc', type: 'document', size: '2.4 MB', encrypted: true }], encryption: 'aes256', status: 'read' },
  { id: 'msg-016', channelId: 'ch-006', sender: 'ENG', senderAvatar: avatars[6], content: 'Deploying node v3.2.1 to staging. New consensus algorithm reduces latency by 23%. ETA: 2hrs.', timestamp: '2026-05-22T08:45:00Z', edited: false, deleted: false, reactions: [{ emoji: '🚀', count: 3, users: ['CO', 'OPS', 'INT'] }], encryption: 'aes256', status: 'read' },
  { id: 'msg-017', channelId: 'ch-006', sender: 'ENG', senderAvatar: avatars[6], content: 'Benchmark: 15,000 msg/sec throughput achieved on testnet. Ready for canary deploy.', timestamp: '2026-05-22T08:30:00Z', edited: false, deleted: false, encryption: 'aes256', status: 'read' },
  { id: 'msg-018', channelId: 'ch-006', sender: 'CO', senderAvatar: avatars[0], content: 'Approved. Canary deploy to Node-03 first. Monitor for 24hrs.', timestamp: '2026-05-22T08:20:00Z', edited: false, deleted: false, replyTo: 'msg-017', encryption: 'aes256', status: 'read' },
  { id: 'msg-019', channelId: 'ch-007', sender: 'CryptOff', senderAvatar: avatars[2], content: 'QKD session established. Entropy pool refreshed: 4096 bits. Quantum-safe keys distributed.', timestamp: '2026-05-22T10:15:00Z', edited: false, deleted: false, encryption: 'quantum', status: 'read' },
  { id: 'msg-020', channelId: 'ch-007', sender: 'CryptOff', senderAvatar: avatars[2], content: 'Post-quantum signature verification: ML-KEM-1024 active on all cryptographic operations.', timestamp: '2026-05-22T10:10:00Z', edited: false, deleted: false, encryption: 'quantum', status: 'read' },
  { id: 'msg-021', channelId: 'ch-007', sender: 'SIG', senderAvatar: avatars[4], content: 'All nodes reporting ML-KEM compliance. Key encapsulation confirmed.', timestamp: '2026-05-22T10:05:00Z', edited: false, deleted: false, replyTo: 'msg-020', encryption: 'quantum', status: 'read' },
  { id: 'msg-022', channelId: 'ch-002', sender: 'INT', senderAvatar: avatars[5], content: 'ELINT: Signal triangulation complete. Hostile jamming source located sector 7. Requesting countermeasures.', timestamp: '2026-05-22T09:45:00Z', edited: false, deleted: false, attachments: [{ name: 'triangulation-map.enc', type: 'image', size: '847 KB', encrypted: true }], encryption: 'e2ee', status: 'read' },
  { id: 'msg-023', channelId: 'ch-002', sender: 'OPS', senderAvatar: avatars[5], content: 'Countermeasures authorized. Deploying decoy signals on adjacent frequencies. Jamming will be neutralized.', timestamp: '2026-05-22T09:40:00Z', edited: false, deleted: false, replyTo: 'msg-022', encryption: 'e2ee', status: 'read' },
  { id: 'msg-024', channelId: 'ch-001', sender: 'MED', senderAvatar: avatars[7], content: 'Medical status: All personnel green. No casualties to report. Med supplies at 94%.', timestamp: '2026-05-22T09:00:00Z', edited: false, deleted: false, encryption: 'e2ee', status: 'delivered' },
  { id: 'msg-025', channelId: 'ch-002', sender: 'XO', senderAvatar: avatars[1], content: 'SITREP: Phase 1 complete. All objectives secured. 0 casualties. 2 hostiles neutralized.', timestamp: '2026-05-22T09:30:00Z', edited: true, deleted: false, reactions: [{ emoji: '✓', count: 6, users: ['CO', 'OPS', 'SIG', 'INT', 'NCO', 'MED'] }], encryption: 'e2ee', status: 'read' },
  { id: 'msg-026', channelId: 'ch-001', sender: 'CO', senderAvatar: avatars[0], content: 'All personnel: stand down for debrief at 1600Z. Mandatory attendance.', timestamp: '2026-05-22T08:00:00Z', edited: false, deleted: false, encryption: 'e2ee', status: 'read' },
  { id: 'msg-027', channelId: 'ch-001', sender: 'INT', senderAvatar: avatars[5], content: 'Threat level updated to ELEVATED. Regional instability detected. All operators maintain E2EE discipline.', timestamp: '2026-05-22T07:30:00Z', edited: false, deleted: false, encryption: 'e2ee', status: 'read' },
  { id: 'msg-028', channelId: 'ch-004', sender: 'SecOff', senderAvatar: avatars[2], content: 'ACCESS LOG: Director-level key access requested by user [CO]. Approve? Legacy auth protocol active.', timestamp: '2026-05-22T07:00:00Z', edited: false, deleted: false, encryption: 'e2ee', status: 'read' },
  { id: 'msg-029', channelId: 'ch-005', sender: 'OpCenter', senderAvatar: avatars[0], content: '📢 SECURITY NOTICE: Phishing attempt detected targeting mesh operators. Verify all key requests via out-of-band channel.', timestamp: '2026-05-21T22:00:00Z', edited: false, deleted: false, encryption: 'aes256', status: 'delivered' },
  { id: 'msg-030', channelId: 'ch-008', sender: 'LOG', senderAvatar: avatars[7], content: 'Quarterly inventory: 23 units deployed, 8 in reserve, 2 in maintenance. Resupply order placed via secure channel.', timestamp: '2026-05-21T22:00:00Z', edited: false, deleted: false, encryption: 'aes256', status: 'read' },
];

export const organizations: Organization[] = [
  { id: 'org-001', name: 'Sovereign Mesh Command', description: 'Primary command authority for the decentralized mesh network', tier: 'sovereign', members: 64, channels: 12, storage: '2.4 PB', status: 'active', createdBy: 'Founder', createdAt: '2025-01-01T00:00:00Z', securityLevel: 'maximum', federation: ['node-alpha', 'node-beta', 'node-gamma'], compliance: ['ISO-27001', 'SOC2', 'FedRAMP'] },
  { id: 'org-002', name: 'Tactical Operations Unit', description: 'Rapid deployment and field operations division', tier: 'military', members: 31, channels: 8, storage: '847 TB', status: 'active', createdBy: 'OpCenter', createdAt: '2025-02-15T08:00:00Z', securityLevel: 'maximum', federation: ['node-delta', 'node-epsilon'], compliance: ['MIL-STD-810', 'NIST-800-53'] },
  { id: 'org-003', name: 'Intel Analysis Directorate', description: 'Signal intelligence and threat analysis', tier: 'government', members: 22, channels: 6, storage: '1.2 PB', status: 'audit', createdBy: 'IntelDir', createdAt: '2025-03-01T09:00:00Z', securityLevel: 'enhanced', federation: ['node-gamma', 'node-zeta'], compliance: ['EO-12333', 'DCID-6/3'] },
  { id: 'org-004', name: 'Mesh Engineering Corp', description: 'Core protocol development and infrastructure', tier: 'enterprise', members: 19, channels: 5, storage: '456 TB', status: 'active', createdBy: 'EngLead', createdAt: '2025-04-01T10:00:00Z', securityLevel: 'standard', federation: ['node-alpha', 'node-delta'], compliance: ['ISO-27001', 'GDPR'] },
];

export const federationNodes: FederationNode[] = [
  { id: 'node-alpha', name: 'Alpha-1', address: '10.0.1.1:8443', status: 'online', version: 'v3.2.1', uptime: 94.7, latency: 12, peers: 5, messagesRelayed: 1458902, lastSync: '2026-05-22T10:30:00Z', region: 'NA-East', certificate: 'SHA256:A3:F1:9C:42', trustLevel: 98 },
  { id: 'node-beta', name: 'Beta-2', address: '10.0.2.1:8443', status: 'online', version: 'v3.2.1', uptime: 88.3, latency: 24, peers: 4, messagesRelayed: 987654, lastSync: '2026-05-22T10:29:00Z', region: 'EU-West', certificate: 'SHA256:B4:G2:0D:53', trustLevel: 95 },
  { id: 'node-gamma', name: 'Gamma-3', address: '10.0.3.1:8443', status: 'syncing', version: 'v3.2.0', uptime: 76.1, latency: 47, peers: 3, messagesRelayed: 456789, lastSync: '2026-05-22T10:15:00Z', region: 'APAC', certificate: 'SHA256:C5:H3:1E:64', trustLevel: 82 },
  { id: 'node-delta', name: 'Delta-4', address: '10.0.4.1:8443', status: 'online', version: 'v3.2.1', uptime: 99.2, latency: 8, peers: 6, messagesRelayed: 2345678, lastSync: '2026-05-22T10:30:00Z', region: 'NA-West', certificate: 'SHA256:D6:I4:2F:75', trustLevel: 99 },
  { id: 'node-epsilon', name: 'Epsilon-5', address: '10.0.5.1:8443', status: 'offline', version: 'v3.1.9', uptime: 45.6, latency: 0, peers: 0, messagesRelayed: 123456, lastSync: '2026-05-21T14:00:00Z', region: 'SA', certificate: 'SHA256:E7:J5:3G:86', trustLevel: 45 },
  { id: 'node-zeta', name: 'Zeta-6', address: '10.0.6.1:8443', status: 'compromised', version: 'v3.1.9', uptime: 12.3, latency: 0, peers: 0, messagesRelayed: 87654, lastSync: '2026-05-20T06:00:00Z', region: 'AF', certificate: 'REVOKED', trustLevel: 5 },
];

export const securityEvents: SecurityEvent[] = [
  { id: 'evt-001', type: 'threat', severity: 'critical', description: 'Unauthorized access attempt on Node-Zeta — certificate mismatch detected', source: 'Node-Zeta', timestamp: '2026-05-22T10:00:00Z', actor: 'UNKNOWN', resolved: false, ipAddress: '185.220.101.x', userAgent: 'Tor-Browser/12.0' },
  { id: 'evt-002', type: 'encryption', severity: 'high', description: 'Key rotation completed — old E2EE keys revoked, new keys distributed', source: 'KeyServer', timestamp: '2026-05-22T10:20:00Z', actor: 'CryptOff', resolved: true, resolvedAt: '2026-05-22T10:22:00Z', ipAddress: '10.0.1.4', userAgent: 'Mesh-Client/3.2.1' },
  { id: 'evt-003', type: 'federation', severity: 'medium', description: 'Node-Gamma sync delayed — network congestion detected on APAC route', source: 'Node-Gamma', timestamp: '2026-05-22T10:15:00Z', actor: 'auto', resolved: false, ipAddress: '10.0.3.1', userAgent: 'Mesh-Node/v3.2.0' },
  { id: 'evt-004', type: 'auth', severity: 'info', description: 'New session established: user [XO] from device [TacPad-07]', source: 'AuthServer', timestamp: '2026-05-22T10:05:00Z', actor: 'XO', resolved: true, resolvedAt: '2026-05-22T10:05:00Z', ipAddress: '10.0.1.22', userAgent: 'Mesh-Client/3.2.1' },
  { id: 'evt-005', type: 'access', severity: 'high', description: 'Elevated privilege escalation — user [NCO] accessed classified channel [crypto-ops]', source: 'AccessCtrl', timestamp: '2026-05-22T09:55:00Z', actor: 'NCO', resolved: true, resolvedAt: '2026-05-22T09:58:00Z', ipAddress: '10.0.2.15', userAgent: 'Mesh-Client/3.2.1' },
  { id: 'evt-006', type: 'threat', severity: 'critical', description: 'Port scan detected from external IP — 42 ports in 3 seconds', source: 'IDS', timestamp: '2026-05-22T09:30:00Z', actor: 'UNKNOWN', resolved: false, ipAddress: '91.234.56.78', userAgent: 'Unknown' },
  { id: 'evt-007', type: 'audit', severity: 'low', description: 'Audit log export requested by [CO] — compliance review', source: 'AuditServer', timestamp: '2026-05-22T09:00:00Z', actor: 'CO', resolved: true, resolvedAt: '2026-05-22T09:15:00Z', ipAddress: '10.0.1.2', userAgent: 'Mesh-Client/3.2.1' },
  { id: 'evt-008', type: 'federation', severity: 'info', description: 'Node-Epsilon reconnection attempt failed — certificate expired', source: 'Node-Epsilon', timestamp: '2026-05-22T08:00:00Z', actor: 'auto', resolved: false, ipAddress: '10.0.5.1', userAgent: 'Mesh-Node/v3.1.9' },
  { id: 'evt-009', type: 'encryption', severity: 'medium', description: 'ML-KEM-1024 key encapsulation success — post-quantum layer active', source: 'CryptoModule', timestamp: '2026-05-22T07:45:00Z', actor: 'CryptOff', resolved: true, resolvedAt: '2026-05-22T07:45:00Z', ipAddress: '10.0.1.4', userAgent: 'Mesh-Client/3.2.1' },
  { id: 'evt-010', type: 'auth', severity: 'low', description: 'Failed login attempt: user [root] — invalid credentials (3 attempts)', source: 'AuthServer', timestamp: '2026-05-22T07:00:00Z', actor: 'UNKNOWN', resolved: false, ipAddress: '10.0.0.99', userAgent: 'curl/8.0' },
  { id: 'evt-011', type: 'threat', severity: 'high', description: 'DNS tunneling detected on subnet 10.0.87.0/24 — possible data exfiltration', source: 'IDS', timestamp: '2026-05-21T23:30:00Z', actor: 'UNKNOWN', resolved: true, resolvedAt: '2026-05-22T01:00:00Z', ipAddress: '10.0.87.12', userAgent: 'Unknown' },
  { id: 'evt-012', type: 'audit', severity: 'info', description: 'Quarterly compliance scan initiated — scanning 64 nodes', source: 'Compliance', timestamp: '2026-05-21T22:00:00Z', actor: 'system', resolved: true, resolvedAt: '2026-05-22T02:00:00Z', ipAddress: '127.0.0.1', userAgent: 'AuditBot/v2.0' },
  { id: 'evt-013', type: 'access', severity: 'medium', description: 'File [ops-plan-nightshade.enc] accessed by [INT] — read-only', source: 'FileServer', timestamp: '2026-05-21T21:00:00Z', actor: 'INT', resolved: true, resolvedAt: '2026-05-21T21:00:00Z', ipAddress: '10.0.1.15', userAgent: 'Mesh-Client/3.2.1' },
  { id: 'evt-014', type: 'encryption', severity: 'high', description: 'Quantum key distribution session completed — 4096 bits entropy added', source: 'QKD-Module', timestamp: '2026-05-21T20:00:00Z', actor: 'CryptOff', resolved: true, resolvedAt: '2026-05-21T20:05:00Z', ipAddress: '10.0.1.4', userAgent: 'Mesh-Client/3.2.1' },
  { id: 'evt-015', type: 'federation', severity: 'critical', description: 'Node-Zeta declared COMPROMISED — isolating from mesh network', source: 'Federation', timestamp: '2026-05-20T06:00:00Z', actor: 'auto', resolved: false, ipAddress: '10.0.6.1', userAgent: 'Mesh-Node/v3.1.9' },
];

export const files: FileItem[] = [
  { id: 'file-001', name: 'ops-plan-nightshade.enc', type: 'document', size: '4.2 MB', uploadedBy: 'OPS', uploadedAt: '2026-05-21T14:00:00Z', channel: 'operations', encrypted: true, downloads: 12, checksum: 'sha256:a1b2c3d4e5f6', accessLevel: 'classified' },
  { id: 'file-002', name: 'key-rotation-schedule.asc', type: 'document', size: '128 KB', uploadedBy: 'CryptOff', uploadedAt: '2026-05-20T10:00:00Z', channel: 'crypto-ops', encrypted: true, downloads: 8, checksum: 'sha256:f6e5d4c3b2a1', accessLevel: 'top-secret' },
  { id: 'file-003', name: 'node-topology-q2-2026.json', type: 'data', size: '856 KB', uploadedBy: 'ENG', uploadedAt: '2026-05-19T16:00:00Z', channel: 'engineering', encrypted: false, downloads: 23, checksum: 'md5:9i8u7y6t5r4e', accessLevel: 'internal' },
  { id: 'file-004', name: 'sigint-summary-may22.pdf', type: 'document', size: '2.1 MB', uploadedBy: 'INT', uploadedAt: '2026-05-22T06:00:00Z', channel: 'intel', encrypted: true, downloads: 5, expiresAt: '2026-05-29T06:00:00Z', checksum: 'sha256:z9x8w7v6u5t4', accessLevel: 'secret' },
  { id: 'file-005', name: 'mesh-v3.2.1-release.asc', type: 'document', size: '24 MB', uploadedBy: 'ENG', uploadedAt: '2026-05-18T12:00:00Z', channel: 'broadcast', encrypted: true, downloads: 47, checksum: 'sha256:s1r2q3p4o5n6', accessLevel: 'internal' },
  { id: 'file-006', name: 'triangulation-data.enc', type: 'data', size: '847 KB', uploadedBy: 'INT', uploadedAt: '2026-05-22T09:45:00Z', channel: 'operations', encrypted: true, downloads: 3, checksum: 'sha256:m1l2k3j4i5h6', accessLevel: 'secret' },
  { id: 'file-007', name: 'personnel-roll-call.csv', type: 'data', size: '64 KB', uploadedBy: 'NCO', uploadedAt: '2026-05-17T08:00:00Z', channel: 'general', encrypted: false, downloads: 31, checksum: 'md5:g7f8d9s0a1p2', accessLevel: 'internal' },
  { id: 'file-008', name: 'compliance-report-q1.pdf', type: 'document', size: '3.6 MB', uploadedBy: 'CO', uploadedAt: '2026-05-16T11:00:00Z', channel: 'general', encrypted: true, downloads: 19, checksum: 'sha256:q1w2e3r4t5y6', accessLevel: 'internal' },
  { id: 'file-009', name: 'network-benchmark-results.json', type: 'data', size: '1.8 MB', uploadedBy: 'ENG', uploadedAt: '2026-05-15T14:00:00Z', channel: 'engineering', encrypted: false, downloads: 15, checksum: 'md5:u7i8o9p0a1s2', accessLevel: 'public' },
  { id: 'file-010', name: 'threat-intel-feed-2026-05.enc', type: 'document', size: '12.4 MB', uploadedBy: 'INT', uploadedAt: '2026-05-14T20:00:00Z', channel: 'intel', encrypted: true, downloads: 6, expiresAt: '2026-06-14T20:00:00Z', checksum: 'sha256:d3f4g5h6j7k8', accessLevel: 'top-secret' },
];

export const currentUser = {
  id: 'user-001',
  name: 'Vibhanshu Buldeo',
  callsign: 'VB',
  rank: 'Commander',
  status: 'online' as const,
  email: 'v.buldeo@mesh-secure.io',
  encryptionKey: 'A3:F1:9C:42:7E:B8:D0:11',
  devices: ['CommandConsole-01', 'TacPad-Pro'],
  sessions: [
    { device: 'CommandConsole-01', lastActive: '2026-05-22T10:30:00Z', ip: '10.0.1.2' },
    { device: 'TacPad-Pro', lastActive: '2026-05-22T09:15:00Z', ip: '10.0.1.2' },
  ],
  securityScore: 96,
  twoFactorEnabled: true,
  pgpKeyId: '0x3A1F9C42',
};

export function getChannelMessages(channelId: string): Message[] {
  return messages.filter(m => m.channelId === channelId);
}

export function getChannel(id: string): Channel | undefined {
  return channels.find(c => c.id === id);
}
