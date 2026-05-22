# MESH API Reference

> API endpoint documentation for the MESH Sovereign Communication Grid.

```
╔══════════════════════════════════════════════════════════════╗
║  API REFERENCE  v1.0                                        ║
║  Base URL: https://meshgrid.io/api                          ║
║  Auth: Bearer token (JWT)                                   ║
╚══════════════════════════════════════════════════════════════╝
```

## Table of Contents

- [Authentication](#authentication)
- [Messages](#messages)
- [Channels](#channels)
- [Federation](#federation)
- [Files](#files)
- [Organizations](#organizations)
- [Audit Log](#audit-log)
- [Security](#security)

---

## Authentication

### POST /api/auth/login

Authenticate a user and receive a session token.

**Request:**
```json
{
  "email": "user@meshgrid.io",
  "password": "••••••••"
}
```

**Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "usr_abc123",
    "email": "user@meshgrid.io",
    "displayName": "User Name",
    "publicKey": "base64-encoded-ed25519-key"
  },
  "expiresAt": 1716543200000
}
```

### POST /api/auth/register

Register a new user.

**Request:**
```json
{
  "email": "user@meshgrid.io",
  "password": "••••••••",
  "displayName": "User Name",
  "publicKey": "base64-encoded-ed25519-key",
  "signedPreKey": {
    "key": "base64-encoded-x25519-key",
    "signature": "base64-encoded-signature",
    "id": 1
  },
  "oneTimePreKeys": [
    { "key": "base64-encoded", "id": 1 },
    { "key": "base64-encoded", "id": 2 }
  ]
}
```

---

## Messages

### POST /api/messages

Send an encrypted message.

**Request:**
```json
{
  "conversationId": "conv_abc123",
  "ciphertext": "base64-encoded-ciphertext",
  "nonce": "base64-encoded-nonce",
  "senderKeyId": 42,
  "recipientFingerprint": "sha256-of-recipient-key"
}
```

**Response:**
```json
{
  "messageId": "msg_7f2a1b3c",
  "timestamp": 1716543200000,
  "status": "delivered"
}
```

### GET /api/messages/:conversationId

Retrieve messages in a conversation.

**Query Parameters:**
| Param | Type | Description |
|---|---|---|
| `before` | string | Cursor for pagination (message ID) |
| `limit` | number | Max messages to return (default: 50, max: 100) |

**Response:**
```json
{
  "messages": [
    {
      "id": "msg_7f2a1b3c",
      "conversationId": "conv_abc123",
      "senderId": "usr_abc123",
      "ciphertext": "base64-encoded",
      "nonce": "base64-encoded",
      "senderKeyId": 42,
      "timestamp": 1716543200000,
      "status": "delivered"
    }
  ],
  "hasMore": false
}
```

---

## Channels

### POST /api/channels

Create an encrypted channel.

**Request:**
```json
{
  "name": "security-team",
  "description": "Security operations channel",
  "type": "encrypted",
  "members": ["usr_abc123", "usr_def456"],
  "encryptedAccessKey": "base64-encoded"
}
```

### GET /api/channels

List accessible channels.

### POST /api/channels/:id/members

Add a member to a channel.

**Request:**
```json
{
  "userId": "usr_ghi789",
  "role": "member",
  "encryptedAccessKey": "base64-encoded"
}
```

---

## Federation

### GET /api/federation/peers

List connected federation peers.

**Response:**
```json
{
  "peers": [
    {
      "nodeId": "a1b2c3d4",
      "hostname": "node-01.meshgrid.io",
      "port": 8443,
      "status": "connected",
      "latencyMs": 42,
      "connectedSince": 1716543200000
    }
  ]
}
```

### POST /api/federation/invite

Invite a federation peer.

**Request:**
```json
{
  "hostname": "node-02.secure.io",
  "port": 8443,
  "publicKey": "base64-encoded-node-key"
}
```

---

## Files

### POST /api/files/upload

Upload an encrypted file (multipart).

**Headers:**
| Header | Value |
|---|---|
| `Content-Type` | `multipart/form-data` |
| `X-File-Key-Id` | `42` |

**Response:**
```json
{
  "fileId": "file_abc123",
  "size": 1048576,
  "integrityHash": "sha256-hash",
  "uploadedAt": 1716543200000
}
```

### GET /api/files/:id

Download an encrypted file.

**Response:** Binary stream (encrypted chunks)

---

## Organizations

### POST /api/organizations

Create an organization.

**Request:**
```json
{
  "name": "Security Division",
  "slug": "security-division",
  "settings": {
    "encryptionPolicy": "required",
    "auditLevel": "all",
    "federationAllowed": true
  }
}
```

### GET /api/organizations/:id/members

List organization members.

---

## Audit Log

### GET /api/audit

Query the immutable audit log.

**Query Parameters:**
| Param | Type | Description |
|---|---|---|
| `start` | number | Start timestamp |
| `end` | number | End timestamp |
| `actor` | string | Filter by actor ID |
| `action` | string | Filter by action type |
| `cursor` | string | Pagination cursor |
| `limit` | number | Page size (max: 1000) |

**Response:**
```json
{
  "entries": [
    {
      "id": "aud_xyz789",
      "timestamp": 1716543200000,
      "actor": "usr_abc123",
      "action": "message.send",
      "resource": "conv_abc123",
      "details": { "messageId": "msg_7f2a1b3c" },
      "hash": "sha256-chain-hash",
      "previousHash": "sha256-of-previous-entry"
    }
  ],
  "nextCursor": "cursor_for_next_page"
}
```

### GET /api/audit/verify

Verify the integrity of the audit chain.

**Response:**
```json
{
  "valid": true,
  "totalEntries": 12847,
  "firstEntry": "aud_000001",
  "lastEntry": "aud_xyz789",
  "rootHash": "merkle-root-hash"
}
```

---

## Security

### GET /api/security/events

List security events.

**Query Parameters:**
| Param | Type | Description |
|---|---|---|
| `severity` | string | `critical` | `warning` | `info` |
| `limit` | number | Page size |
| `cursor` | string | Pagination cursor |

**Response:**
```json
{
  "events": [
    {
      "id": "evt_001",
      "severity": "critical",
      "type": "decryption.failure",
      "message": "Failed decryption from 10.0.1.45",
      "timestamp": 1716543200000,
      "metadata": {
        "sourceIp": "10.0.1.45",
        "userId": "usr_suspicious"
      }
    }
  ]
}
```

### POST /api/security/keys/rotate

Trigger a key rotation.

**Request:**
```json
{
  "organizationId": "org_abc123",
  "reason": "scheduled"
}
```

### GET /api/security/health

System health check.

**Response:**
```json
{
  "status": "healthy",
  "version": "1.0.0",
  "uptime": 1234567,
  "components": {
    "database": { "status": "healthy", "latencyMs": 3 },
    "redis": { "status": "healthy", "latencyMs": 1 },
    "websocket": { "status": "healthy", "connections": 1247 },
    "federation": { "status": "healthy", "peers": 12 }
  }
}
```

### GET /api/security/metrics

Prometheus-formatted metrics.

```
# HELP mesh_messages_total Total messages processed
# TYPE mesh_messages_total counter
mesh_messages_total{status="encrypted"} 87234

# HELP mesh_connections_active Active WebSocket connections
# TYPE mesh_connections_active gauge
mesh_connections_active 1247

# HELP mesh_api_latency_ms API request latency
# TYPE mesh_api_latency_ms histogram
mesh_api_latency_ms_bucket{le="10"} 12345
mesh_api_latency_ms_bucket{le="50"} 45678
mesh_api_latency_ms_bucket{le="100"} 78901
mesh_api_latency_ms_bucket{le="+Inf"} 87234
```

---

## Error Responses

All API endpoints return consistent error responses:

```json
{
  "error": {
    "code": "RATE_LIMITED",
    "message": "Too many requests. Try again in 5 seconds.",
    "details": {
      "retryAfter": 5000
    }
  }
}
```

### Error Codes

| Code | HTTP Status | Description |
|---|---|---|
| `UNAUTHORIZED` | 401 | Invalid or expired token |
| `FORBIDDEN` | 403 | Insufficient permissions |
| `NOT_FOUND` | 404 | Resource not found |
| `RATE_LIMITED` | 429 | Rate limit exceeded |
| `VALIDATION_ERROR` | 422 | Invalid request data |
| `ENCRYPTION_ERROR` | 422 | Cryptographic operation failed |
| `INTERNAL_ERROR` | 500 | Internal server error |
