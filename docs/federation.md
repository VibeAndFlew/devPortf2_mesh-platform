# MESH Federation Protocol

> Mesh-to-mesh node federation — decentralized, encrypted, sovereign.

```
╔══════════════════════════════════════════════════════════════╗
║  FEDERATION PROTOCOL SPECIFICATION  v1.0                    ║
║  Protocol: Noise_NX_25519_AESGCM_SHA256                     ║
║  Transport: mTLS · WSS · Peer Discovery: DHT                ║
╚══════════════════════════════════════════════════════════════╝
```

## Table of Contents

- [Overview](#overview)
- [Node Identity](#node-identity)
- [Handshake Protocol](#handshake-protocol)
- [Message Relay](#message-relay)
- [Peer Discovery](#peer-discovery)
- [Channel Bridging](#channel-bridging)
- [Offline Message Queue](#offline-message-queue)
- [Security Considerations](#security-considerations)

---

## Overview

MESH Federation enables sovereign nodes to connect into a global mesh network while maintaining:

- **Node sovereignty** — each node is independently operated and governed
- **Cryptographic identity** — nodes are identified by Ed25519 public keys
- **Zero-trust routing** — relay nodes cannot inspect message content
- **Decentralized discovery** — no central directory service

---

## Node Identity

### Identity Certificate

Each node has a self-signed identity certificate containing:

```typescript
interface NodeCertificate {
  nodeId: string;                   // SHA-256 of public key
  publicKey: Uint8Array;            // Ed25519 public key (32 bytes)
  hostname: string;                 // Publicly reachable hostname
  federationPort: number;           // Federation WSS port (default: 8443)
  capabilities: string[];           // ["mesh-v1", "file-relay", "audit-relay"]
  issuedAt: number;                 // Unix timestamp
  expiresAt: number;                // Expiration timestamp
  signature: Uint8Array;            // Self-signature
}
```

### Node Address Format

```
@node_id:hostname:port

Example:
@a1b2c3d4:node-01.meshgrid.io:8443
```

---

## Handshake Protocol

### Noise Protocol Framework

MESH uses the **Noise_NX_25519_AESGCM_SHA256** pattern for the federation handshake:

```
Noise_NX_25519_AESGCM_SHA256:
  → e, s
  ← e, ee, es, se
  → (transport messages)
```

### Handshake Flow

```
Initiator (Node A)                     Responder (Node B)
    │                                       │
    │  mTLS connection                      │
    │──────────────────────────────────────►│
    │                                       │
    │  Verify mTLS certificate              │
    │  Extract node identity key            │
    │                                       │
    │  Generate ephemeral X25519 key        │
    │  → e (public ephemeral)               │
    │  → s (static public key)              │
    │──────────────────────────────────────►│
    │                                       │
    │                                       │  Generate ephemeral key
    │                                       │  Compute DH:
    │                                       │    ee = DH(e, e_remote)
    │                                       │    es = DH(s, e_remote)
    │                                       │    se = DH(e, s_remote)
    │                                       │  Derive handshake hash
    │                                       │
    │  ← e, ee, es, se                      │
    │◄──────────────────────────────────────│
    │                                       │
    │  Compute DH:                          │
    │    ee = DH(e, e_remote)              │
    │    es = DH(e, s_remote)              │
    │    se = DH(s, e_remote)              │
    │  Derive handshake hash               │
    │                                       │
    │  Transport phase (encrypted):         │
    │  → NodeCertificate                   │
    │  → Capabilities                      │
    │──────────────────────────────────────►│
    │                                       │
    │  ← NodeCertificate                   │
    │  ← Capabilities                      │
    │◄──────────────────────────────────────│
    │                                       │
    │  VERIFY: both nodes authenticated    │
    │  Connection established               │
```

### Transport Encryption

After the handshake, all messages are encrypted using AES-256-GCM with keys derived from the handshake hash:

```typescript
const encryptionKey = HKDF-SHA256(handshakeHash, "mesh-fed-transport", 32);
const decryptionKey = HKDF-SHA256(handshakeHash, "mesh-fed-transport", 32);
```

---

## Message Relay

### Message Format

```typescript
interface FederatedMessage {
  type: "message" | "receipt" | "typing" | "presence";
  messageId: string;              // UUIDv4
  senderId: string;               // User ID on origin node
  recipientId: string;            // User ID on destination node
  originNodeId: string;           // SHA-256 of origin node's public key
  ciphertext: Uint8Array;         // E2EE message payload
  nonce: Uint8Array;              // AES-GCM nonce (12 bytes)
  signature: Uint8Array;          // Ed25519 signature
  timestamp: number;              // Unix timestamp
  ttl: number;                    // Time-to-live in seconds
}
```

### Relay Flow

```
Node A ──► Federation Bridge ──► Node B
   │                                  │
   │  1. Verify message signature     │
   │  2. Lookup recipient node        │
   │     via routing table            │
   │  3. Check TTL                    │
   │  4. Encrypt relay payload        │
   │     (transport encryption)       │
   │─────────────────────────────────►│
   │                                  │
   │                                  │  1. Decrypt relay payload
   │                                  │  2. Verify origin signature
   │                                  │  3. Deliver to recipient
   │                                  │  4. Send receipt
   │◄─────────────────────────────────│
```

---

## Peer Discovery

### DHT-Based Discovery

MESH uses a **Kademlia-inspired DHT** for decentralized peer discovery:

```typescript
interface PeerInfo {
  nodeId: string;
  publicKey: Uint8Array;
  addresses: { hostname: string; port: number }[];
  latency: number;        // RTT in ms
  lastSeen: number;       // Unix timestamp
  reputation: number;     // 0.0 to 1.0
}
```

### Bootstrap Process

1. Node starts with a list of bootstrap peers (hardcoded or from DNS)
2. Node generates a random Node ID and announces itself
3. Node performs iterative lookup to fill its routing table
4. Node publishes its address to `k` closest peers
5. Node subscribes to peer availability updates

### Routing Table

Each node maintains a routing table with `k=8` buckets:

```
Bucket 0: distance 2^0   ─ peers with IDs sharing 0 prefix bits
Bucket 1: distance 2^1   ─ peers with IDs sharing 1 prefix bit
...
Bucket 255: distance 2^255
```

---

## Channel Bridging

### Bridge Request

```typescript
interface ChannelBridge {
  type: "bridge-request" | "bridge-accept" | "bridge-reject" | "bridge-close";
  channelId: string;            // Local channel ID
  remoteChannelId?: string;     // Remote channel ID (response)
  nodeId: string;               // Target node
  permissions: string[];        // ["read", "write", "admin"]
  encryptedAccessKey: string;   // Encrypted channel access key
}
```

### Bridge Flow

```
Node A                          Node B
  │                               │
  │  Bridge Request               │
  │  channel: #general            │
  │──────────────────────────────►│
  │                               │
  │                               │  Verify permissions
  │                               │  Create mirror channel
  │                               │  #general@node-a
  │                               │
  │  Bridge Accept                │
  │  remoteId: #general@node-a    │
  │◄──────────────────────────────│
  │                               │
  │════ Messages synced ═══════►│
  │     bidirectionally           │
```

---

## Offline Message Queue

When a recipient node is unreachable, messages are queued for deferred delivery:

```typescript
interface QueuedMessage {
  messageId: string;
  recipientNodeId: string;
  ciphertext: Uint8Array;
  queuedAt: number;
  expiresAt: number;          // TTL-based expiration
  retryCount: number;
  nextRetryAt: number;        // Exponential backoff
}
```

### Delivery Retry Policy

| Attempt | Delay | Total Time |
|---|---|---|
| 1 | 10s | 10s |
| 2 | 1m | 1m 10s |
| 3 | 5m | 6m 10s |
| 4 | 15m | 21m 10s |
| 5 | 1h | 1h 21m |
| 6+ | 4h | Max 24h |

Messages are discarded after TTL expiration (configurable, default: 24h).

---

## Security Considerations

### Federation Threat Model

| Threat | Mitigation |
|---|---|
| Rogue node joining | mTLS certificate verification + reputation scoring |
| Message spoofing | Ed25519 signatures on all messages |
| Replay attacks | Monotonic message IDs + timestamp validation |
| Traffic analysis | Padding to uniform sizes (512-byte blocks) |
| Sybil attack | Proof-of-work for node registration (future) |
| Eclipse attack | DHT redundancy with randomized peer sampling |
| Denial of service | Token bucket rate limiting per peer |

### Rate Limiting

Each federation peer is rate-limited:

```typescript
const rateLimit = {
  messages: { window: 1000, max: 100 },      // 100 msg/s
  connections: { window: 60000, max: 10 },    // 10 conn/min
  discovery: { window: 3600000, max: 1000 },  // 1000 queries/h
};
```

### Certificate Revocation

Revoked certificates are propagated through the mesh via a **gossip protocol**:

1. Node discovers a revoked certificate (via OCSP or CRL)
2. Node signs a revocation notice with its own key
3. Notice is gossiped to k random peers
4. Peers verify and propagate
5. Revoked nodes are excluded from routing tables
