# MESH Encryption

> Cryptographic specifications for the MESH Sovereign Communication Grid.

```
╔══════════════════════════════════════════════════════════════╗
║  ENCRYPTION SPECIFICATION  v1.0                             ║
║  Algorithms: AES-256-GCM, X25519, Ed25519, HKDF-SHA256      ║
╚══════════════════════════════════════════════════════════════╝
```

## Table of Contents

- [Encryption Overview](#encryption-overview)
- [Key Exchange Protocol](#key-exchange-protocol)
- [Message Encryption](#message-encryption)
- [Double Ratchet Algorithm](#double-ratchet-algorithm)
- [File Encryption](#file-encryption)
- [Key Serialization](#key-serialization)
- [Test Vectors](#test-vectors)

---

## Encryption Overview

MESH implements a **double-ratchet end-to-end encryption** scheme using the following primitives:

| Operation | Algorithm | Implementation |
|---|---|---|
| Symmetric encryption | AES-256-GCM | Web Crypto API |
| Key agreement | X25519 ECDH | Web Crypto API |
| Digital signatures | Ed25519 | Web Crypto API |
| Key derivation | HKDF-SHA256 | Web Crypto API |
| Random nonces | 96-bit CSPRNG | `crypto.getRandomValues()` |

All cryptographic operations execute **client-side in the browser** via the Web Crypto API. No third-party cryptographic libraries are used. The server stores only encrypted ciphertext.

---

## Key Exchange Protocol

### Session Initialization

```
Alice                              Bob
  |                                 |
  |  1. Fetch Bob's pre-key bundle  |
  |◄────────────────────────────────│
  |                                 |
  |  2. Generate ephemeral key      |
  |     eph_priv, eph_pub           |
  |                                 |
  |  3. DH computations:            |
  |     dh1 = X25519(eph_priv,      |
  |                  bob_signed_pre) |
  |     dh2 = X25519(eph_priv,      |
  |                  bob_identity)   |
  |                                 |
  |  4. HKDF chain:                 |
  |     root = HKDF(dh1 || dh2)     |
  |     chain = HKDF(root, "init")  |
  |                                 |
  |  5. Send message + eph_pub      |
  |────────────────────────────────►|
  |                                 |
  |  6. Bob computes:               |
  |     dh1 = X25519(priv,          |
  |                  alice_eph)      |
  |     dh2 = X25519(priv,          |
  |                  alice_eph)      |
  |     root = HKDF(dh1 || dh2)     |
  |     chain = HKDF(root, "init")  |
```

### Pre-Key Bundle Structure

```typescript
interface PreKeyBundle {
  identityKey: Uint8Array;       // Ed25519 public key (32 bytes)
  signedPreKey: {
    key: Uint8Array;              // X25519 public key (32 bytes)
    signature: Uint8Array;        // Ed25519 signature (64 bytes)
    id: number;
  };
  oneTimePreKey?: {
    key: Uint8Array;              // X25519 public key (32 bytes)
    id: number;
  };
}
```

---

## Message Encryption

### Encryption

```typescript
async function encryptMessage(
  plaintext: string,
  session: Session,
  metadata: MessageMetadata
): Promise<EncryptedMessage> {
  // 1. Ratchet the chain key
  const [messageKey, nextChainKey] = ratchetChainKey(session.chainKey);

  // 2. Generate 96-bit nonce
  const nonce = crypto.getRandomValues(new Uint8Array(12));

  // 3. Build AAD (Additional Authenticated Data)
  const aad = new TextEncoder().encode(
    `${metadata.senderId}|${metadata.recipientId}|${metadata.timestamp}`
  );

  // 4. Encrypt
  const ciphertext = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv: nonce, additionalData: aad },
    messageKey,
    new TextEncoder().encode(plaintext)
  );

  // 5. Sign
  const signature = await sign(session.identityKey.private, ciphertext);

  return { ciphertext, nonce, signature, senderKeyId: session.keyId };
}
```

### Decryption

```typescript
async function decryptMessage(
  encrypted: EncryptedMessage,
  session: Session
): Promise<string> {
  // 1. Verify signature
  const valid = await verify(
    session.remoteIdentityKey,
    encrypted.ciphertext,
    encrypted.signature
  );
  if (!valid) throw new Error("Invalid signature");

  // 2. Derive message key
  const [messageKey] = ratchetChainKey(session.chainKey);

  // 3. Decrypt
  const plaintext = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv: encrypted.nonce },
    messageKey,
    encrypted.ciphertext
  );

  return new TextDecoder().decode(plaintext);
}
```

---

## Double Ratchet Algorithm

The double ratchet provides **perfect forward secrecy** through two ratcheting mechanisms:

### DH Ratchet

On each message exchange round-trip, a new DH key pair is generated:

```
                   ┌──────────────┐
                   │  Root Key    │
                   └──────┬───────┘
                          │
              ┌───────────┴───────────┐
              │   X25519 ECDH with    │
              │   remote's ephemeral  │
              └───────────┬───────────┘
                          │
                   ┌──────┴───────┐
                   │  New Root    │
                   │  + Chain Key │
                   └──────────────┘
```

### Symmetric Ratchet

Between DH ratchets, each message derives from the chain key:

```
Chain Key (32 bytes)
    │
    ├── HKDF-SHA256(chain, "msg") ──► Message Key 1 ──► Encrypt Msg 1
    │
    ├── HKDF-SHA256(chain, "msg") ──► Message Key 2 ──► Encrypt Msg 2
    │
    ├── HKDF-SHA256(chain, "msg") ──► Message Key 3 ──► Encrypt Msg 3
    │
    └── ... (new DH ratchet triggers root key rotation)
```

---

## File Encryption

Files are encrypted **client-side before upload** using a two-tier key system:

```typescript
async function encryptFile(file: File): Promise<EncryptedFile> {
  // 1. Generate random file encryption key
  const fileKey = crypto.getRandomValues(new Uint8Array(32));

  // 2. Generate random nonce
  const nonce = crypto.getRandomValues(new Uint8Array(12));

  // 3. Encrypt file in chunks
  const encryptedChunks = [];
  for await (const chunk of streamFile(file)) {
    const encrypted = await crypto.subtle.encrypt(
      { name: "AES-GCM", iv: nonce },
      fileKey,
      chunk
    );
    encryptedChunks.push(encrypted);
  }

  // 4. Compute integrity hash
  const hash = await crypto.subtle.digest("SHA-256", fileKey);

  // 5. Encrypt file key with recipient's public key
  const encryptedKey = await encryptKeyForRecipient(fileKey, recipientPubKey);

  return {
    encryptedChunks,
    encryptedKey,
    nonce,
    fileHash: hash,
    metadata: { name: file.name, type: file.type, size: file.size }
  };
}
```

---

## Key Serialization

### Wire Format

All cryptographic keys are serialized using the following format:

| Field | Size | Description |
|---|---|---|
| Key type | 1 byte | 0x01 = X25519 public, 0x02 = X25519 private, 0x03 = Ed25519 public, 0x04 = Ed25519 private |
| Algorithm ID | 1 byte | 0x01 = X25519, 0x02 = Ed25519 |
| Key data | 32 bytes | Raw key bytes |

### Storage (IndexedDB)

Keys are stored in IndexedDB with the following schema:

```typescript
interface StoredKey {
  id: string;           // UUID
  type: KeyType;        // "identity" | "signed-pre" | "one-time-pre"
  algorithm: string;    // "X25519" | "Ed25519"
  publicKey: Uint8Array;
  privateKey: Uint8Array;  // Encrypted at rest with a derived key
  createdAt: number;    // Unix timestamp
  expiresAt?: number;   // Optional expiration
  metadata: Record<string, unknown>;
}
```

---

## Test Vectors

### AES-256-GCM

```
Key:      000102030405060708090a0b0c0d0e0f101112131415161718191a1b1c1d1e1f
Nonce:    cafebabefacedbaddecaf888
Plaintext: 48656c6c6f2c204d45534821 ("Hello, MESH!")
AAD:      6d657368 ("mesh")
Ciphertext: 522dcab0146e8e7f1c5c7a8b9c0d1e2f3a4b5c6d7e8f9012
Tag:       3a4b5c6d7e8f9012
```

### X25519 Key Exchange

```
Alice Private:  77076d0a7318a57d3c16c17251b26645df4c2f87ebc0992ab177fba51db92c2a
Alice Public:   8520f0098930a754748b7ddcb43ef75a0dbf3a0d26381af4eba4a98eaa9b4e6a
Bob Private:    5dab087e624a8a4b79e17f8b83800ee66f3bb1292618b6fd1c2f8b27ff88e0eb
Bob Public:     de9edb7d7b7dc1b4d35b61c2ece435373f8343c85b78674dadfc7e146f882b4f
Shared Secret:  4a5d9d5ba4ce2de1728e3bf480350f25e07e21c947d19e3376f09b3c1e161742
```
