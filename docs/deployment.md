# MESH Deployment Guide

> Production deployment guides for the MESH Sovereign Communication Grid.

```
╔══════════════════════════════════════════════════════════════╗
║  DEPLOYMENT GUIDE  v1.0                                     ║
║  Platforms: Vercel · Docker · Self-hosted · Air-gapped      ║
╚══════════════════════════════════════════════════════════════╝
```

## Table of Contents

- [Prerequisites](#prerequisites)
- [Vercel Deployment](#vercel-deployment)
- [Docker Deployment](#docker-deployment)
- [Self-Hosted Deployment](#self-hosted-deployment)
- [Environment Configuration](#environment-configuration)
- [Database Setup](#database-setup)
- [Reverse Proxy](#reverse-proxy)
- [Monitoring](#monitoring)

---

## Prerequisites

- Node.js 20+ or Bun 1.1+
- PostgreSQL 16+
- Redis 7+
- Domain with TLS certificate (for production)

---

## Vercel Deployment

### Setup

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Link project
vercel link

# Set environment variables
vercel env add MESH_ENCRYPTION_KEY
vercel env add DATABASE_URL
vercel env add REDIS_URL
vercel env add AUTH_SECRET

# Deploy
vercel --prod
```

### Configuration

The `vercel.json` at the project root handles routing, headers, and region configuration. Default regions:

- `iad1` — US East (primary)
- `hkg1` — Asia Pacific
- `lhr1` — Europe

### Environment Variables on Vercel

All environment variables should be marked as **sensitive** (encrypted at rest).

---

## Docker Deployment

### Build

```bash
# Build the image
docker build -t mesh-platform:latest .

# Verify
docker images | grep mesh-platform
```

### Run

```bash
# Basic run
docker run -d \
  --name mesh-platform \
  -p 4007:4007 \
  --env-file .env.production \
  mesh-platform:latest

# With volume mounts for persistent data
docker run -d \
  --name mesh-platform \
  -p 4007:4007 \
  -v mesh-data:/app/data \
  --env-file .env.production \
  mesh-platform:latest
```

### Docker Compose

```yaml
# docker-compose.yml
version: "3.8"

services:
  mesh:
    build: .
    ports:
      - "4007:4007"
    environment:
      - NODE_ENV=production
      - DATABASE_URL=postgresql://mesh:${DB_PASSWORD}@db:5432/mesh
      - REDIS_URL=redis://redis:6379
    depends_on:
      - db
      - redis
    volumes:
      - mesh-data:/app/data
    restart: unless-stopped

  db:
    image: postgres:16-alpine
    environment:
      - POSTGRES_USER=mesh
      - POSTGRES_PASSWORD=${DB_PASSWORD}
      - POSTGRES_DB=mesh
    volumes:
      - postgres-data:/var/lib/postgresql/data
    restart: unless-stopped

  redis:
    image: redis:7-alpine
    volumes:
      - redis-data:/data
    restart: unless-stopped

volumes:
  mesh-data:
  postgres-data:
  redis-data:
```

---

## Self-Hosted Deployment

### System Requirements

| Resource | Minimum | Recommended |
|---|---|---|
| CPU | 2 cores | 4+ cores |
| RAM | 4 GB | 8+ GB |
| Disk | 20 GB | 50+ GB SSD |
| Network | 100 Mbps | 1 Gbps |

### Install Dependencies

```bash
# Node.js 20+
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo bash -
sudo apt-get install -y nodejs

# PostgreSQL 16
sudo apt-get install -y postgresql-16

# Redis 7
sudo apt-get install -y redis-server

# PM2 (process manager)
npm i -g pm2
```

### Build and Run

```bash
# Clone
git clone https://github.com/meshgrid/mesh-platform.git
cd mesh-platform

# Install
npm install --legacy-peer-deps

# Build
npm run build

# Start with PM2
pm2 start npm --name "mesh" -- start

# Save PM2 config
pm2 save
pm2 startup
```

---

## Environment Configuration

### Production `.env`

```
NODE_ENV=production
NEXT_PUBLIC_APP_URL=https://meshgrid.io
NEXT_PUBLIC_API_URL=https://api.meshgrid.io

MESH_ENCRYPTION_KEY=<256-bit hex key>

DATABASE_URL=postgresql://mesh:password@localhost:5432/mesh
DATABASE_SSL=true

REDIS_URL=rediss://:password@localhost:6379
REDIS_TLS=true

AUTH_SECRET=<random string>
AUTH_URL=https://meshgrid.io

MESH_FEDERATION_ENABLED=true
MESH_FEDERATION_PORT=8443
MESH_FEDERATION_TLS_CERT=/etc/ssl/mesh/cert.pem
MESH_FEDERATION_TLS_KEY=/etc/ssl/mesh/key.pem

SENTRY_DSN=https://key@o123456.ingest.sentry.io/123456
```

---

## Database Setup

### Initialize

```bash
# Create database
createdb mesh

# Run migrations
npm run db:migrate

# Seed default data
npm run db:seed
```

### Backup

```bash
# Daily backup
pg_dump mesh > /backups/mesh-$(date +%Y%m%d).sql

# Restore
psql mesh < /backups/mesh-20260522.sql
```

---

## Reverse Proxy

### Nginx Configuration

```nginx
server {
    listen 443 ssl http2;
    server_name meshgrid.io;

    ssl_certificate /etc/letsencrypt/live/meshgrid.io/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/meshgrid.io/privkey.pem;

    # Security headers
    add_header Strict-Transport-Security "max-age=63072000; includeSubDomains" always;
    add_header X-Content-Type-Options nosniff;
    add_header X-Frame-Options SAMEORIGIN;

    # WebSocket support
    location /api/ws {
        proxy_pass http://127.0.0.1:4007;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
    }

    location / {
        proxy_pass http://127.0.0.1:4007;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

---

## Monitoring

### Health Check Endpoint

```bash
curl https://meshgrid.io/api/health
# Response: { "status": "healthy", "uptime": 1234567, "version": "1.0.0" }
```

### Prometheus Metrics

```
curl https://meshgrid.io/api/metrics
# Exposes:
#   mesh_messages_total
#   mesh_connections_active
#   mesh_encryption_operations
#   mesh_federation_peers
#   mesh_api_latency_ms
```

### Logging

All logs are structured JSON, suitable for ingestion into Loki, Elasticsearch, or similar:

```json
{
  "level": "info",
  "timestamp": "2026-05-22T14:32:17.428Z",
  "service": "mesh-api",
  "message": "Message relayed",
  "messageId": "msg_7f2a1b3c",
  "latencyMs": 42
}
```
