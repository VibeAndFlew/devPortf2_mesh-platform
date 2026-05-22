# MESH Architecture

> Secure communication system design — encryption, federation, and zero-trust principles

```
╔══════════════════════════════════════════════════════════════╗
║  ARCHITECTURE OVERVIEW                                      ║
║  Zero-trust · End-to-end encrypted · Federated mesh network ║
╚══════════════════════════════════════════════════════════════╝
```

## Table of Contents

- [System Design](#system-design)
- [Cryptographic Architecture](#cryptographic-architecture)
- [Federation Protocol](#federation-protocol)
- [Data Flow](#data-flow)
- [Security Boundaries](#security-boundaries)
- [Scalability Model](#scalability-model)

---

## System Design

MESH uses a **three-tier zero-trust architecture** where cryptographic boundaries define security domains rather than network perimeters.

```
┌─────────────────────────────────────────────────────────────────┐
│                     CLIENT TIER (Browser)                        │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │  @mesh/react-sdk                                         │  │
│  │  ├── E2EE Engine (Web Crypto API)                        │  │
│  │  ├── Key Store (IndexedDB + HSM interface)               │  │
│  │  ├── Federation Client (Noise Protocol)                  │  │
│  │  └── Local Audit Buffer (encrypted)                      │  │
│  └───────────────────────────────────────────────────────────┘  │
├─────────────────────────────────────────────────────────────────┤
│                     EDGE TIER (CDN / Gateway)                    │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │  @mesh/edge                                               │  │
│  │  ├── TLS Termination (mTLS for federation)                │  │
│  │  ├── Rate Limiter (token bucket)                          │  │
│  │  ├── DDoS Mitigation                                      │  │
│  │  └── Edge Cache (cached ciphertext only)                  │  │
│  └───────────────────────────────────────────────────────────┘  │
├─────────────────────────────────────────────────────────────────┤
│                     SERVER TIER (Zero-Knowledge)                 │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │  @mesh/server                                             │  │
│  │  ├── API Gateway (Next.js Route Handlers)                 │  │
│  │  ├── WebSocket Relay (message routing, no plaintext)      │  │
│  │  ├── Federation Bridge (node-to-node proxy)               │  │
│  │  ├── Audit Log (immutable, append-only)                   │  │
│  │  └── Job Queue (Bull + Redis)                             │  │
│  └───────────────────────────────────────────────────────────┘  │
├─────────────────────────────────────────────────────────────────┤
│                     FEDERATION TIER (Mesh Network)               │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │  @mesh/federation                                         │  │
│  │  ├── Node Discovery (DHT-based)                           │  │
│  │  ├── Mutual Authentication (mTLS + Noise)                 │  │
│  │  ├── Channel Bridging                                     │  │
│  │  └── Message Routing (Dijkstra over mesh graph)           │  │
│  └───────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

---

## Cryptographic Architecture

### Key Hierarchy

```
  Root Identity Key (Ed25519)
  ├── Signed Pre-Key (X25519) — rotated weekly
  │   ├── Session Key (AES-256-GCM) — per conversation
  │   │   ├── Message Key — per message (ratcheted)
  │   │   └── Attachment Key — per file
  │   └── Chain Key (HKDF-SHA256) — ratcheted per message
  └── Federation Key (Ed25519) — node identity for mesh
```

### Encryption Flow

```
  Sender                           Receiver
    │                                 │
    │  Fetch pre-key bundle           │
    │◄────────────────────────────────│
    │                                 │
    │  X25519 ECDH                    │
    │  ├── ephemeral = random()       │
    │  ├── shared = ecdh(eph, pre)    │
    │  └── root = HKDF(shared)        │
    │                                 │
    │  AES-256-GCM Encrypt            │
    │  ├── key = HKDF(root, "msg")    │
    │  ├── nonce = increment()        │
    │  └── ciphertext = encrypt()     │
    │                                 │
    │  Send ciphertext + public_eph   │
    │────────────────────────────────►│
    │                                 │
    │                                 │  X25519 ECDH
    │                                 │  ├── shared = ecdh(eph, priv)
    │                                 │  └── root = HKDF(shared)
    │                                 │
    │                                 │  AES-256-GCM Decrypt
    │                                 │  ├── key = HKDF(root, "msg")
    │                                 │  ├── nonce = increment()
    │                                 │  └── plaintext = decrypt()
```

### Perfect Forward Secrecy

Each message ratchets the key material using a double-ratchet algorithm:

1. **DH Ratchet** — new ECDH on each message exchange round-trip
2. **Symmetric Ratchet** — HKDF-derived chain keys between DH ratchets

This ensures that compromise of a session key does not reveal past or future messages.

---

## Federation Protocol

### Handshake (Noise Protocol Framework)

```
  Node A                              Node B
    │                                    │
    │  Noise_NX_25519_AESGCM_SHA256     │
    │  ├── prologue = "MESH_FED_v1"     │
    │  ├── s = static Ed25519 key       │
    │  └── e = ephemeral X25519 key     │
    │                                    │
    │  → e, s                            │
    │──────────────────────────────────►│
    │                                    │
    │  ← e, ee, es, se                  │
    │◄──────────────────────────────────│
    │                                    │
    │  Transport Phase                  │
    │  (encrypted, authenticated)       │
    │══════════════════════════════════►│
```

### Message Routing

MESH nodes form a mesh network where messages are routed using a dynamic shortest-path algorithm:

1. Each node maintains a **routing table** of known nodes and their online status
2. Discovery uses **DHT-based peer sampling** for decentralized node discovery
3. Messages carry **ciphertext only** — relay nodes cannot inspect content
4. Offline messages are **queued with deferred delivery** and TTL enforcement

### Channel Bridging

Channels can be bridged across federation boundaries:

```
  /channel/abc@node-a.meshgrid.io  ←→  /channel/xyz@node-b.meshgrid.io
```

Bridged channels replicate ciphertext across nodes — each node stores an encrypted copy,
with access control enforced by the originating node's key server.

---

## Data Flow

### Message Delivery

```
  Client A                    Server A                  Server B                 Client B
    │                           │                          │                       │
    │  POST /api/messages       │                          │                       │
    │  { ciphertext, nonce,    │                          │                       │
    │    sender_key_id,         │                          │                       │
    │    recipient_fingerprint }│                          │                       │
    │──────────────────────────►│                          │                       │
    │                           │  Validate + Store        │                       │
    │                           │  (ciphertext only)       │                       │
    │                           │                          │                       │
    │                           │  If federated:          │                       │
    │                           │  POST /federation/relay  │                       │
    │                           │─────────────────────────►│                       │
    │                           │                          │  Validate + Store     │
    │                           │                          │                       │
    │                           │                          │  WebSocket push       │
    │                           │                          │──────────────────────►│
    │                           │                          │                       │
    │  WebSocket push           │                          │                       │
    │◄──────────────────────────│                          │                       │
```

### File Upload

```
  Client                          Server                        Storage
    │                               │                             │
    │  Generate AES-256-GCM key     │                             │
    │  Encrypt file in chunks       │                             │
    │  Upload encrypted chunks      │                             │
    │──────────────────────────────►│                             │
    │                               │  Verify integrity hash      │
    │                               │  Store encrypted chunks     │
    │                               │────────────────────────────►│
    │                               │                             │
    │  Receive file_id + hash       │                             │
    │◄──────────────────────────────│                             │
    │                               │                             │
    │  Encrypt AES key with         │                             │
    │  recipient's public key       │                             │
    │  POST key_id to server        │                             │
    │──────────────────────────────►│                             │
```

---

## Security Boundaries

```
┌──────────────────────────────────────────────────┐
│                   PUBLIC NETWORK                  │
│                                                   │
│   ┌─────────┐    ┌─────────┐    ┌─────────┐      │
│   │  Client  │    │  Edge   │    │  Node B │      │
│   │  (TLS)   │    │  (TLS)  │    │  (mTLS) │      │
│   └────┬─────┘    └────┬────┘    └────┬────┘      │
│        │                │               │         │
├────────┼────────────────┼───────────────┼─────────┤
│        │   TRUSTED NETWORK              │         │
│   ┌────┴────────────────────────────────┴────┐    │
│   │           APPLICATION SERVER             │    │
│   │  ┌──────────┐  ┌──────────┐  ┌────────┐│    │
│   │  │  API     │  │   WS     │  │ Queue  ││    │
│   │  └────┬─────┘  └────┬─────┘  └───┬────┘│    │
│   │       │              │            │      │    │
│   │  ┌────┴──────────────┴────────────┴────┐│    │
│   │  │         DATA LAYER                  ││    │
│   │  │  ┌──────┐ ┌──────┐ ┌──────┐       ││    │
│   │  │  │  PG  │ │ Redis│ │ S3   │       ││    │
│   │  │  └──────┘ └──────┘ └──────┘       ││    │
│   │  └────────────────────────────────────┘│    │
│   └─────────────────────────────────────────┘    │
└──────────────────────────────────────────────────┘
```

- **Client-to-Server**: TLS 1.3 + application-layer E2EE (double encryption)
- **Server-to-Server (federation)**: mTLS with mutual certificate verification
- **Server-to-Database**: TLS + column-level encryption for message payloads
- **Storage**: Server-side encryption at rest (AES-256) + client-side E2EE

---

## Scalability Model

```
Load Balancer
    │
    ├── API Instance 1 ──┐
    ├── API Instance 2 ──┤── Redis Pub/Sub ──► WebSocket Clients
    ├── API Instance 3 ──┘
    │
    ├── PgBouncer ──► PostgreSQL (Primary + Replicas)
    │
    └── Bull Queue Workers ──► S3/MinIO
```

**Capacity per instance**:
- Concurrent WebSocket connections: 5,000
- Messages per second: 2,500
- File upload throughput: 100 MB/s
- API requests per second: 10,000

Horizontal scaling is linear — add instances behind the load balancer for increased capacity.
