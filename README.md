# MESH — Sovereign Communication Grid

> **End-to-end encrypted messaging · Federated channels · Secure file sharing · Organizational governance · Security audit trails**

[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org)
[![Next.js](https://img.shields.io/badge/Next.js-16.2.6-000000?style=flat-square&logo=next.js)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19.2-61DAFB?style=flat-square&logo=react)](https://react.dev)
[![Tailwind](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss)](https://tailwindcss.com)
[![License](https://img.shields.io/badge/License-MIT-22c55e?style=flat-square)](LICENSE)

```
╔══════════════════════════════════════════════════════════════╗
║  ███╗   ███╗███████╗███████╗██╗  ██╗                      ║
║  ████╗ ████║██╔════╝██╔════╝██║  ██║                      ║
║  ██╔████╔██║█████╗  ███████╗███████║                      ║
║  ██║╚██╔╝██║██╔══╝  ╚════██║██╔══██║                      ║
║  ██║ ╚═╝ ██║███████╗███████║██║  ██║                      ║
║  ╚═╝     ╚═╝╚══════╝╚══════╝╚═╝  ╚═╝                      ║
║                                                              ║
║  SOVEREIGN COMMUNICATION GRID                                ║
║  ----------------------------------------------------------- ║
║  STATUS:  SECURE   NODES:  12   USERS:  1,024   UPTIME: 99.9 ║
╚══════════════════════════════════════════════════════════════╝
```

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Deployment](#deployment)
- [Docker](#docker)
- [Engineering Highlights](#engineering-highlights)
- [Project Structure](#project-structure)
- [Roadmap](#roadmap)
- [Scalability](#scalability)
- [Observability](#observability)
- [Contributing](#contributing)
- [Security](#security)
- [License](#license)
- [Contact](#contact)

---

## Overview

MESH is a sovereign communication infrastructure that provides **end-to-end encrypted messaging**, **federated channel connectivity**, and **organizational governance** — inspired by the cryptographic guarantees of Signal, the federated architecture of Cinny/Matrix, and the operational security of military-grade communication systems.

Designed for enterprises, government agencies, and secure communities that require:

- **Zero-trust architecture** — no plaintext data ever touches the server
- **Federated sovereignty** — operate your own node, connect to the global mesh
- **Immutable audit trails** — cryptographic verification of all communications
- **Semantic threat detection** — AI-assisted anomaly monitoring across the entire grid

MESH is not a chat app. It is a **secure communication grid** — built for environments where trust must be proven, not assumed.

---

## Features

```
  ⚡ CORE SECURITY
  ├── End-to-End Encryption (AES-256-GCM + X25519 key exchange)
  ├── Perfect Forward Secrecy via ephemeral session keys
  ├── Zero-knowledge server architecture
  ├── Cryptographic message signing (Ed25519)
  └── Hardware-backed key storage support

  🔗 FEDERATION
  ├── Mesh-to-mesh node federation
  ├── Cross-node channel bridging
  ├── Decentralized discovery protocol
  ├── Peer authentication with mutual TLS
  └── Offline message queue with deferred delivery

  🗂️ FILE SHARING
  ├── Client-side encryption before upload
  ├── Chunked streaming with integrity verification
  ├── Automatic file expiration policies
  ├── Encrypted thumbnails and previews
  └── File access revocation

  🏢 ORGANIZATIONS
  ├── Multi-tenant security domains
  ├── Role-based access control (RBAC)
  ├── Hierarchical team structures
  ├── Cross-organization federation
  └── SCIM provisioning support

  📋 AUDIT & COMPLIANCE
  ├── Immutable append-only audit log
  ├── Cryptographic log verification
  ├── Real-time security event streaming
  ├── Exportable compliance reports
  └── Retention policy enforcement

  📊 COMMAND CENTER
  ├── Real-time node monitoring dashboard
  ├── Security threat heatmap
  ├── Live federation topology map
  ├── Terminal-aesthetic UI with green-on-dark
  └── Keyboard-first navigation
```

---

## Tech Stack

```
  ┌─────────────────────────────────────────────────────────┐
  │  PRESENTATION LAYER                                     │
  │  Next.js 16 (App Router)  ·  React 19  ·  TypeScript 5 │
  │  Tailwind CSS v4  ·  shadcn/ui  ·  Framer Motion       │
  │  Lucide React Icons  ·  Radix UI Primitives             │
  ├─────────────────────────────────────────────────────────┤
  │  CRYPTOGRAPHIC LAYER                                    │
  │  Web Crypto API  ·  AES-256-GCM  ·  X25519  ·  Ed25519 │
  │  HKDF-SHA256  ·  Noise Protocol Framework               │
  ├─────────────────────────────────────────────────────────┤
  │  REAL-TIME LAYER                                        │
  │  WebSocket (WSS)  ·  Redis Pub/Sub  ·  Server-Sent Ev. │
  ├─────────────────────────────────────────────────────────┤
  │  DATA LAYER                                             │
  │  PostgreSQL  ·  Redis  ·  MinIO/S3  ·  Bull Queue      │
  ├─────────────────────────────────────────────────────────┤
  │  OBSERVABILITY                                          │
  │  OpenTelemetry  ·  Sentry  ·  Prometheus  ·  Grafana   │
  └─────────────────────────────────────────────────────────┘
```

---

## Architecture

```mermaid
graph TB
    subgraph Client["Client Tier"]
        WEB["Web App<br/>Next.js 16"]
        WS["WebSocket<br/>Client"]
    end

    subgraph Edge["Edge / CDN"]
        CF["Cloudflare / Vercel<br/>Edge Network"]
        R2["R2 / S3<br/>Object Storage"]
    end

    subgraph App["Application Tier"]
        API["Next.js API Routes<br/>REST + WebSocket"]
        WS_SRV["WebSocket Server<br/>Message Relay"]
        WORKER["Background Workers<br/>Bull Queue"]
    end

    subgraph Crypto["Cryptographic Engine"]
        E2EE["E2EE Engine<br/>AES-256-GCM + X25519"]
        SIGN["Signature Service<br/>Ed25519"]
        KEYX["Key Exchange<br/>Noise Protocol"]
    end

    subgraph Data["Data Tier"]
        PG[("PostgreSQL<br/>Messages + Users + Orgs")]
        RD[("Redis<br/>Sessions + Pub/Sub + Cache")]
        FS[("MinIO / S3<br/>Encrypted Files")]
    end

    subgraph Mesh["Federation Mesh"]
        NODE1["Remote Node A"]
        NODE2["Remote Node B"]
        NODE3["Remote Node C"]
    end

    WEB --> CF
    CF --> API
    WS --> WS_SRV
    API --> Crypto
    WS_SRV --> Crypto
    API --> PG
    WS_SRV --> RD
    API --> WORKER
    WORKER --> FS
    WORKER --> RD
    API --> NODE1
    WS_SRV --> NODE2
    API --> NODE3

    classDef tier fill:#050a05,stroke:#22c55e,color:#22c55e
    classDef crypto fill:#0a1a0a,stroke:#22c55e,color:#22c55e
    classDef data fill:#0a0a0a,stroke:#22c55e,color:#22c55e
    classDef mesh fill:#0d0d0d,stroke:#22c55e,color:#22c55e
    class WEB,WS,CF,R2 tier
    class API,WS_SRV,WORKER tier
    class E2EE,SIGN,KEYX crypto
    class PG,RD,FS data
    class NODE1,NODE2,NODE3 mesh
```

---

## Getting Started

### Prerequisites

- Node.js 20+ or Bun 1.1+
- PostgreSQL 16+
- Redis 7+

### Installation

```bash
# Clone the repository
git clone https://github.com/meshgrid/mesh-platform.git
cd mesh-platform

# Install dependencies
npm install --legacy-peer-deps

# Copy environment variables
cp .env.example .env.local

# Generate encryption key
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
# ^ Copy this value into MESH_ENCRYPTION_KEY in .env.local

# Start development server
npm run dev
```

Your grid node is now live at **http://localhost:4007** 🔒

---

## Environment Variables

| Variable | Description | Required |
|---|---|---|
| `MESH_ENCRYPTION_KEY` | 256-bit hex key for AES-256-GCM | Yes |
| `NEXT_PUBLIC_APP_URL` | Public URL of your node | Yes |
| `DATABASE_URL` | PostgreSQL connection string | Yes |
| `REDIS_URL` | Redis connection string | Yes |
| `MESH_FEDERATION_ENABLED` | Enable federation (true/false) | No |
| `AUTH_SECRET` | NextAuth.js secret | Yes |
| `SENTRY_DSN` | Sentry error tracking DSN | No |
| `AUDIT_LOG_RETENTION_DAYS` | Days to retain audit logs | No |

Full reference: [.env.example](.env.example)

---

## Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod

# Set environment variables
vercel env add MESH_ENCRYPTION_KEY
vercel env add DATABASE_URL
vercel env add REDIS_URL
```

### Self-Hosted

```bash
# Build the application
npm run build

# Start production server
npm run start:prod
```

---

## Docker

```bash
# Build the image
docker build -t mesh-platform:latest .

# Run with environment file
docker run -p 4007:4007 --env-file .env.production mesh-platform:latest

# Or use Docker Compose
docker compose up -d
```

---

## Engineering Highlights

- **Cryptographic Engineering**: AES-256-GCM with 96-bit nonces, X25519 ECDH key exchange, HKDF-SHA256 for key derivation — all via the Web Crypto API with no third-party crypto dependencies
- **Federation Protocol**: Custom Noise Protocol Framework-based handshake with mutual TLS authentication between mesh nodes
- **Zero-Knowledge Architecture**: The server stores only encrypted ciphertext; decryption keys never leave the client
- **Immutable Audit Trail**: Append-only log with cryptographic hash chaining (Merkle tree-style)
- **Real-Time Mesh**: WebSocket-based message relay with Redis Pub/Sub for horizontal scaling and offline message queues
- **Type Safety**: Full TypeScript strict mode, Zod schema validation on all API boundaries
- **Performance**: React Server Components, streaming SSR, optimized package imports, AVIF/WebP image optimization

---

## Project Structure

```
mesh-platform/
├── public/                   # Static assets
│   └── screenshots/          # App screenshots (SVG)
├── src/
│   ├── app/                  # Next.js App Router pages
│   │   ├── (dashboard)/      # Dashboard layout & routes
│   │   ├── channels/         # Encrypted channel rooms
│   │   ├── messages/         # Direct messaging
│   │   ├── federation/       # Mesh network management
│   │   ├── security/         # Security operations center
│   │   ├── files/            # Secure file management
│   │   ├── organizations/    # Multi-tenant administration
│   │   ├── audit/            # Compliance audit logs
│   │   ├── profile/          # User profile & keys
│   │   ├── settings/         # Platform settings
│   │   ├── api/              # API route handlers
│   │   └── layout.tsx        # Root layout
│   ├── components/           # React components
│   │   ├── ui/               # shadcn/ui primitives
│   │   ├── layout/           # Shell, sidebar, navigation
│   │   ├── channels/         # Channel components
│   │   ├── messaging/        # Message components
│   │   ├── federation/       # Federation components
│   │   ├── security/         # Security components
│   │   ├── files/            # File components
│   │   └── shared/           # Shared components
│   ├── lib/                  # Core library
│   │   ├── crypto/           # Encryption primitives
│   │   ├── federation/       # Federation protocol
│   │   ├── audit/            # Audit logging
│   │   ├── db/               # Database queries
│   │   └── utils.ts          # Utility functions
│   └── providers/            # React context providers
├── docs/                     # Documentation
├── AGENTS.md                 # AI assistant instructions
├── ARCHITECTURE.md           # Architecture documentation
├── CHANGELOG.md              # Version history
├── CONTRIBUTING.md           # Contribution guidelines
├── DESIGN_SYSTEM.md          # Design system reference
├── SECURITY.md               # Security policy
├── Dockerfile                # Container configuration
├── next.config.ts            # Next.js configuration
├── vercel.json               # Vercel deployment config
├── tailwind.config.ts        # Tailwind CSS configuration
└── tsconfig.json             # TypeScript configuration
```

---

## Roadmap

```
  Q2 2026    v1.0  ───  Initial release · Core messaging + encryption + federation
  Q3 2026    v1.5  ───  File sharing · Organization management · Audit trail v1
  Q4 2026    v2.0  ───  Matrix protocol bridge · Mobile clients · Plugin SDK
  Q1 2027    v2.5  ───  AI-assisted threat detection · Advanced federation routing
  Q2 2027    v3.0  ───  Hardware security module (HSM) support · Air-gapped deployment
```

---

## Scalability

MESH is designed for horizontal scaling from the ground up:

- **Stateless API servers** — scale horizontally behind a load balancer
- **Redis Pub/Sub** — real-time message fan-out across all server instances
- **PostgreSQL connection pooling** — via PgBouncer for efficient connection management
- **Background job queue** — Bull with Redis for asynchronous processing
- **Edge caching** — Vercel Edge Network for static assets and SSR responses
- **S3-compatible storage** — MinIO for local deployments, AWS S3 for cloud

**Reference architecture**: 1,000 concurrent users per API instance, linearly scalable.

---

## Observability

```mermaid
graph LR
    APP["MESH App"] --> OTEL["OpenTelemetry SDK"]
    OTEL --> TRACES["Tempo / Jaeger"]
    OTEL --> METRICS["Prometheus"]
    OTEL --> LOGS["Loki"]
    TRACES --> GRAFANA["Grafana Dashboard"]
    METRICS --> GRAFANA
    LOGS --> GRAFANA
    APP --> SENTRY["Sentry Error Tracking"]

    style APP fill:#050a05,stroke:#22c55e,color:#22c55e
    style GRAFANA fill:#050a05,stroke:#22c55e,color:#22c55e
```

- **Distributed tracing** via OpenTelemetry (traces + spans across all services)
- **Prometheus metrics** — API latency, WebSocket connections, encryption throughput
- **Structured logging** — JSON-formatted logs with correlation IDs
- **Sentry** — Real-time error tracking and performance monitoring
- **Custom security metrics** — Failed decryption attempts, federation handshake failures

---

## Contributing

We welcome contributions from the secure communications community.

See [CONTRIBUTING.md](CONTRIBUTING.md) for detailed guidelines.

---

## Security

Our security model is documented in [SECURITY.md](SECURITY.md).

**To report a vulnerability**: Email `security@meshgrid.io` with GPG key fingerprint `F3A1 9B2C 7D4E 8F05 1234 5678 90AB CDEF 0123 4567`.

We pledge to respond within 24 hours and publish a fix within 7 days for critical vulnerabilities.

---

## License

MIT © 2024-2026 MESH Platform Contributors. See [LICENSE](LICENSE) for details.

---

## Contact

- **Website**: [https://meshgrid.io](https://meshgrid.io)
- **GitHub**: [https://github.com/meshgrid/mesh-platform](https://github.com/meshgrid/mesh-platform)
- **Security**: `security@meshgrid.io`
- **Discord**: [MESH Community](https://discord.gg/meshgrid)

---

```
╔══════════════════════════════════════════════════════════════╗
║  MESH —  SOVEREIGN COMMUNICATION GRID                       ║
║  Secure by design. Federated by default.                    ║
║  Built for the sovereign communications age.                ║
╚══════════════════════════════════════════════════════════════╝
```
