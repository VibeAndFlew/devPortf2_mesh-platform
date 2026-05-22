# MESH Security

> Security policy, threat model, vulnerability reporting, and cryptographic specification

```
╔══════════════════════════════════════════════════════════════╗
║  SECURITY DOCUMENTATION                                     ║
║  Classification: PUBLIC                                     ║
║  Last Updated: May 2026                                     ║
╚══════════════════════════════════════════════════════════════╝
```

---

## Table of Contents

- [Security Policy](#security-policy)
- [Threat Model](#threat-model)
- [Cryptographic Specifications](#cryptographic-specifications)
- [Key Management](#key-management)
- [Federation Security](#federation-security)
- [Incident Response](#incident-response)
- [Vulnerability Reporting](#vulnerability-reporting)
- [Disclosure Timeline](#disclosure-timeline)

---

## Security Policy

MESH follows a **zero-trust security model** with the following axioms:

1. **The server is untrusted** — all encryption/decryption happens client-side
2. **Keys belong to users** — the server never has access to private keys
3. **Forward secrecy is mandatory** — session key compromise does not retroactively decrypt past messages
4. **All communication is authenticated** — every message carries a cryptographic signature
5. **The audit log is immutable** — once written, records cannot be modified or deleted

---

## Threat Model

### Adversary Capabilities

| Threat | Mitigation |
|---|---|
| **Passive network surveillance** | TLS 1.3 + application-layer E2EE (double encryption) |
| **Server compromise** | Zero-knowledge architecture — server stores only ciphertext |
| **Database breach** | Column-level encryption + client-side E2EE |
| **Man-in-the-middle** | Certificate pinning + Noise Protocol handshake verification |
| **Impersonation** | Ed25519 digital signatures on all messages |
| **Replay attack** | 96-bit nonces with monotonic counters |
| **Timing side-channel** | Constant-time comparison for MAC verification |
| **Quantum computer (future)** | Post-quantum resistant key exchange ready (Kyber-1024 planned) |
| **Federation node compromise** | mTLS + per-message signatures + reputation scoring |
| **Insider threat** | Immutable audit trail + separation of duties via RBAC |

### Out of Scope

- Physical access to client devices (mitigated by HSM support in v3.0)
- Compromise of the client application binary (verified builds planned)
- Side-channel attacks requiring physical proximity

---

## Cryptographic Specifications

### Encryption Algorithms

| Operation | Algorithm | Parameter |
|---|---|---|
| Symmetric encryption | AES-256-GCM | 256-bit key, 96-bit nonce, 128-bit auth tag |
| Key exchange | X25519 | Curve25519 ECDH |
| Digital signatures | Ed25519 | 512-bit signature |
| Key derivation | HKDF-SHA256 | 256-bit output |
| Random number generation | `crypto.getRandomValues()` | Web Crypto API |

### Protocol Specifications

```
Encryption:
  ciphertext = AES-256-GCM-Encrypt(
    key = HKDF-SHA256(root_key, "mesh-message-key"),
    nonce = 96-bit random,
    plaintext = message || padding,
    aad = sender_id || recipient_id || timestamp
  )

Signature:
  signed_message = Ed25519-Sign(
    private_key,
    message = ciphertext || nonce || sender_id || timestamp
  )

Key Exchange (X25519 + HKDF):
  shared_secret = X25519(local_ephemeral_priv, remote_ephemeral_pub)
  root_key = HKDF-SHA256(shared_secret, "mesh-root-key", 32)
  chain_key = HKDF-SHA256(root_key, "mesh-chain-key-0", 32)
```

### Ratchet Algorithm

Each conversation uses a **double ratchet** for perfect forward secrecy:

1. **DH Ratchet**: On each message exchange round-trip, a new DH key pair is generated and the shared secret is re-derived
2. **Symmetric Ratchet**: Between DH ratchets, each message derives a new message key from the chain key using HKDF-SHA256

---

## Key Management

### Key Lifecycle

```
  ┌──────────┐    ┌───────────┐    ┌──────────┐    ┌──────────┐
  │  CREATE  │───►│   ROTATE  │───►│   ACTIVE │───►│  RETIRE  │
  └──────────┘    └───────────┘    └──────────┘    └──────────┘
       │                                                │
       └────────────────────────────────────────────────┘
                     (emergency revoke)
```

### Key Types

| Key | Type | Lifetime | Storage |
|---|---|---|---|
| Identity Key (IK) | Ed25519 | Permanent | IndexedDB / HSM |
| Signed Pre-Key (SPK) | X25519 | 7 days | Server (public) + Client (private) |
| One-Time Pre-Keys (OTPK) | X25519 | Single use | Server (public) + Client (private) |
| Session Root Key | HKDF output | Session lifetime | In-memory only |
| Message Keys | AES-256 | Single message | In-memory only |

### Pre-Key Distribution

1. On registration, client generates 1 IK, 1 SPK, and 100 OTPK
2. Public keys are uploaded to the server
3. When initiating a conversation, the client fetches the recipient's pre-key bundle
4. After use, OTPKs are deleted from the server
5. When OTPK pool drops below 10, client generates 100 more

---

## Federation Security

### Mutual Authentication

Federation connections require **mutual TLS** (mTLS) where:

1. Each node presents a certificate signed by the MESH federation CA (or a custom CA)
2. Certificates encode the node's identity key fingerprint
3. Certificate revocation is propagated via the federation gossip protocol

### Noise Protocol Handshake

The federation handshake uses **Noise_NX_25519_AESGCM_SHA256**:

```
  → e, s
  ← e, ee, es, se
  → (transport encrypted)
```

This provides:
- Mutual authentication
- Perfect forward secrecy
- Identity hiding (optional)

### Federation Threat Mitigations

| Threat | Mitigation |
|---|---|
| Rogue node joining | mTLS certificate verification + reputation scoring |
| Message spoofing | Ed25519 signatures on all federated messages |
| Traffic analysis | Padding to uniform message sizes |
| Denial of service | Token bucket rate limiting per node |
| Eclipse attack | DHT redundancy with randomized peer sampling |

---

## Incident Response

### Severity Levels

| Level | Description | Response Time | Fix Time |
|---|---|---|---|
| **CRITICAL** | Active exploitation, key compromise | 1 hour | 24 hours |
| **HIGH** | Vulnerability with demonstrated exploit | 4 hours | 72 hours |
| **MEDIUM** | Theoretical vulnerability, limited impact | 24 hours | 14 days |
| **LOW** | Best practice violation, hardening | 7 days | 30 days |

### Response Process

1. **Triage** — Verify report, assess severity, assign handler
2. **Containment** — Deploy emergency measures (key rotation, node isolation)
3. **Analysis** — Root cause analysis, reproduction, impact assessment
4. **Fix** — Develop and review patch
5. **Deployment** — Roll out fix with security advisory
6. **Post-mortem** — Document lessons learned, update threat model

---

## Vulnerability Reporting

We take security seriously. If you discover a vulnerability in MESH:

### Contact

**Email**: `security@meshgrid.io`

**GPG Key**:
```
Fingerprint: F3A1 9B2C 7D4E 8F05 1234 5678 90AB CDEF 0123 4567
Download: https://meshgrid.io/security/mesh-security.asc
```

### Guidelines

- Do not publicly disclose vulnerabilities before we have had a chance to respond
- Include clear steps to reproduce the issue
- Include your estimated severity assessment
- If possible, include a proof of concept (non-destructive)
- Encrypt all communications with the provided GPG key

### Scope

In-scope:
- The MESH web application running on `*.meshgrid.io`
- The MESH federation protocol implementation
- The MESH cryptographic library (`src/lib/crypto/`)
- Build and deployment pipelines

Out-of-scope:
- Third-party dependencies (report via their respective channels)
- Physical security of infrastructure
- Social engineering attacks on MESH team members

---

## Disclosure Timeline

We follow **Coordinated Vulnerability Disclosure (CVD)**:

1. **Report received** — automated acknowledgment
2. **Triage** — within 24 hours
3. **Investigation** — assessment and reproduction
4. **Fix development** — patch created and reviewed
5. **Embargo period** — 30-90 days for user patch window
6. **Public disclosure** — advisory published with CVE

---

## Cryptographic Audit History

| Date | Auditor | Scope | Result |
|---|---|---|---|
| Dec 2024 | Internal | Protocol specification | All findings addressed |
| Mar 2025 | TBD | Implementation audit | Pending |
| Q3 2026 | TBD | Third-party security audit | Scheduled |

---

```
╔══════════════════════════════════════════════════════════════╗
║  MESH takes security seriously.                             ║
║  Contact: security@meshgrid.io                              ║
║  GPG: F3A1 9B2C 7D4E 8F05 1234 5678 90AB CDEF 0123 4567   ║
╚══════════════════════════════════════════════════════════════╝
```
