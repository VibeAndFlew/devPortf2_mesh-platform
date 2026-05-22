# MESH Messaging

> Real-time secure messaging architecture — E2EE, WebSocket relay, offline queues.

```
╔══════════════════════════════════════════════════════════════╗
║  MESSAGING ARCHITECTURE  v1.0                               ║
║  Transport: WebSocket (WSS) · Relay: Redis Pub/Sub          ║
║  Encryption: AES-256-GCM + X25519 + Double Ratchet          ║
╚══════════════════════════════════════════════════════════════╝
```

## Table of Contents

- [Architecture Overview](#architecture-overview)
- [Message Flow](#message-flow)
- [WebSocket Protocol](#websocket-protocol)
- [Message Types](#message-types)
- [Offline Delivery](#offline-delivery)
- [Rate Limiting](#rate-limiting)

---

## Architecture Overview

The messaging system uses a **WebSocket relay architecture** where:

1. Clients connect to their home server via WebSocket (WSS)
2. The server relays encrypted ciphertext between connected clients
3. Cross-server delivery uses Redis Pub/Sub for horizontal scaling
4. Federation delivery uses the mesh networking protocol
5. The server never has access to plaintext

```
  Client A ──WSS──► Server ──Redis Pub/Sub──► Server ──WSS──► Client B
                      │                           │
                      └─── Federation Bridge ─────┘
                                    │
                              ┌─────┴─────┐
                              │  Node C    │
                              └───────────┘
```

---

## Message Flow

### Direct Message (Same Server)

```
Client A                        Server                       Client B
   │                              │                             │
   │  1. Encrypt message          │                             │
   │     (AES-256-GCM)           │                             │
   │                              │                             │
   │  2. WS Send:                 │                             │
   │  { type: "message",         │                             │
   │    ciphertext, nonce,       │                             │
   │    sender_id, recipient_id }│                             │
   │────────────────────────────►│                             │
   │                              │  3. Verify signature        │
   │                              │  4. Lookup recipient conn   │
   │                              │  5. Relay ciphertext        │
   │                              │────────────────────────────►│
   │                              │                             │
   │  6. Delivery receipt         │                             │
   │◄────────────────────────────│                             │
   │                              │                             │
   │                              │  7. Decrypt & display       │
```

### Cross-Server Message

```
Client A    Server A    Redis Pub/Sub    Server B    Client B
   │           │              │              │           │
   │  Encrypt  │              │              │           │
   │──────────►│              │              │           │
   │           │  Publish     │              │           │
   │           │─────────────►│              │           │
   │           │              │  Subscribe   │           │
   │           │              │─────────────►│           │
   │           │              │              │  Relay    │
   │           │              │              │──────────►│
   │           │              │              │           │
   │  Receipt  │              │              │           │
   │◄──────────│              │              │           │
```

---

## WebSocket Protocol

### Connection

```typescript
// Client connects
const ws = new WebSocket(`wss://${host}/api/ws`);

// Authentication (within 5 seconds of connect)
ws.send(JSON.stringify({
  type: "auth",
  token: "session_token",
  deviceId: "device-uuid",
  publicKey: "base64-encoded-public-key"
}));

// Server response
ws.onmessage = (event) => {
  const msg = JSON.parse(event.data);
  if (msg.type === "auth-success") {
    console.log("Authenticated:", msg.userId);
  }
};
```

### Message Frame

All WebSocket messages follow a consistent frame format:

```typescript
interface WSMessage {
  type: MessageType;
  id: string;                     // UUIDv4, for deduplication
  payload: Record<string, unknown>;
  timestamp: number;
  signature?: string;             // Ed25519 signature (optional, for critical messages)
}
```

### Message Types

```typescript
type MessageType =
  // Connection lifecycle
  | "auth" | "auth-success" | "auth-error"
  | "ping" | "pong"

  // Messaging
  | "message" | "message-receipt" | "message-read"
  | "message-delete" | "message-edit"

  // Presence
  | "presence" | "typing" | "typing-stop"

  // Key management
  | "key-rotation" | "key-request" | "key-response"

  // Channel operations
  | "channel-join" | "channel-leave" | "channel-update"

  // Error
  | "error";
```

### Heartbeat

```typescript
// Client sends every 30 seconds
{ type: "ping", timestamp: Date.now() }

// Server responds
{ type: "pong", timestamp: Date.now() }

// Server disconnects if no ping for 90 seconds
```

---

## Message Types

### Outgoing Message

```typescript
{
  type: "message",
  id: "msg_7f2a1b3c",
  payload: {
    conversationId: "conv_abc123",
    ciphertext: "base64-encoded-ciphertext",
    nonce: "base64-encoded-nonce",
    senderKeyId: 42,
    recipientFingerprint: "sha256-of-recipient-key",
    replyTo?: string    // Optional message ID
  },
  timestamp: 1716543200000
}
```

### Delivery Receipt

```typescript
{
  type: "message-receipt",
  id: "rcpt_8g3h4i5j",
  payload: {
    messageId: "msg_7f2a1b3c",
    status: "delivered" | "read" | "failed",
    timestamp: 1716543205000
  }
}
```

### Typing Indicator

```typescript
{
  type: "typing",
  id: "typ_9k0l1m2n",
  payload: {
    conversationId: "conv_abc123",
    isTyping: true      // or false for typing-stop
  },
  timestamp: 1716543200000
}
```

---

## Offline Delivery

### Queue Architecture

When a recipient is offline, messages are queued in Redis:

```typescript
interface OfflineMessage {
  messageId: string;
  conversationId: string;
  ciphertext: Uint8Array;
  nonce: Uint8Array;
  senderId: string;
  senderKeyId: number;
  timestamp: number;
  expiresAt: number;        // Configurable TTL
}
```

### Delivery on Reconnect

1. Client authenticates via WebSocket
2. Server checks Redis for pending offline messages
3. Server delivers queued messages (in order, with receipt)
4. Client acknowledges each message
5. Acknowledged messages are removed from the queue

### Queue Configuration

```typescript
const offlineQueue = {
  maxMessages: 1000,           // Max messages per user
  defaultTTL: 7 * 24 * 3600,  // 7 days in seconds
  maxBatchSize: 50,           // Max messages per delivery batch
};
```

---

## Rate Limiting

### Per-Connection Limits

| Metric | Limit |
|---|---|
| Messages per second | 10 |
| Outgoing per minute | 300 |
| Typing indicators per second | 1 |
| Connection duration | No limit |
| Auth attempts per minute | 5 |

### Enforcement

Rate limits are enforced using a **token bucket algorithm**:

```typescript
class TokenBucket {
  constructor(
    public capacity: number,       // Max burst
    public fillRate: number,       // Tokens per second
    public window: number          // Window in ms
  ) {}

  async consume(tokens: number): Promise<boolean> {
    // Returns true if allowed, false if rate limited
  }
}
```

When rate limited, the server sends:

```typescript
{
  type: "error",
  id: "err_rate_limit",
  payload: {
    code: "RATE_LIMITED",
    message: "Too many messages. Try again in 5 seconds.",
    retryAfter: 5000
  },
  timestamp: 1716543200000
}
```
