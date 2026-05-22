# Contributing to MESH

> Thank you for contributing to secure, sovereign communication infrastructure.

```
╔══════════════════════════════════════════════════════════════╗
║  CONTRIBUTING GUIDELINES  v1.0                              ║
║  Every contribution strengthens the mesh.                   ║
╚══════════════════════════════════════════════════════════════╝
```

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Workflow](#development-workflow)
- [Code Standards](#code-standards)
- [Cryptography Contributions](#cryptography-contributions)
- [Pull Request Process](#pull-request-process)
- [Testing](#testing)
- [Documentation](#documentation)

---

## Code of Conduct

We are committed to fostering an open and welcoming environment. All participants agree to:

- Use welcoming and inclusive language
- Be respectful of differing viewpoints and experiences
- Gracefully accept constructive criticism
- Focus on what is best for the community and secure communication

**Reporting violations**: `conduct@meshgrid.io` — all reports are confidential.

---

## Getting Started

### Prerequisites

- Node.js 20+ or Bun 1.1+
- PostgreSQL 16+
- Redis 7+
- Git LFS (for large test fixtures)

### Setup

```bash
# Fork and clone
git clone https://github.com/your-username/mesh-platform.git
cd mesh-platform

# Install dependencies
npm install --legacy-peer-deps

# Copy environment
cp .env.example .env.local

# Generate encryption key
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Start development server
npm run dev
```

---

## Development Workflow

1. **Create an issue** for your change before starting work
2. **Discuss the approach** with maintainers — especially for cryptographic or security changes
3. **Branch from `main`**: `git checkout -b feat/your-feature-name`
4. **Write code** following the standards below
5. **Write tests** — coverage must not decrease
6. **Run validation**: `npm run validate`
7. **Submit a pull request** with a clear description

### Branch Naming

| Prefix | Use |
|---|---|
| `feat/` | New features |
| `fix/` | Bug fixes |
| `security/` | Security patches |
| `crypto/` | Cryptographic changes |
| `docs/` | Documentation |
| `refactor/` | Code refactoring |

---

## Code Standards

### TypeScript

- **strict mode** enabled — no `any` types unless absolutely necessary and documented
- Use Zod schemas for all runtime data validation
- Prefer `const` over `let` — avoid mutation
- Exhaustive switch statements with type narrowing
- No `eslint-disable` without a documented reason

### React

- Server Components by default — only add `"use client"` when necessary
- Use `React.useActionState` for form handling
- Framer Motion for animations — prefer layout animations over explicit variants
- Radix UI primitives for interactive components — built on, not replaced

### CSS / Tailwind

- Follow the design system tokens in `DESIGN_SYSTEM.md`
- Use Tailwind utility classes — avoid custom CSS unless absolutely required
- Dark mode only — no light mode support
- Green accent (`#22c55e`) for encryption indicators and active states only

### File Organization

```
src/
  app/           — Next.js App Router pages (co-located data fetching)
  components/    — React components (one component per file)
  lib/           — Pure functions, crypto, utilities (zero side-effects)
  providers/     — React context providers
```

---

## Cryptography Contributions

**Warning**: Cryptographic code requires extra scrutiny.

### Guidelines for Crypto PRs

1. **Prefer the Web Crypto API** — no third-party crypto libraries
2. **Constant-time operations** — all comparison and verification must be timing-safe
3. **No custom primitives** — only standardized, peer-reviewed algorithms
4. **Document the protocol** — every cryptographic function must reference its specification
5. **Test vectors** — include known-answer tests for all cryptographic operations
6. **Two-reviewer rule** — crypto PRs require approval from 2 maintainers

### Approved Algorithms

Use only:
- Symmetric: AES-256-GCM
- Key exchange: X25519
- Signatures: Ed25519
- KDF: HKDF-SHA256
- Hashing: SHA-256, SHA-512

---

## Pull Request Process

1. **Title format**: `type(scope): description` (e.g., `feat(messaging): add message reactions`)
2. **Description**: Include what, why, and how. Link to the related issue
3. **Checklist**: Ensure all items are checked before requesting review
4. **Size limit**: PRs should be < 500 lines changed. Break large features into multiple PRs
5. **CI must pass**: All lint, typecheck, and test checks
6. **Review**: At least one maintainer review required (two for crypto)

### PR Template

```markdown
## Description
[Describe the change, motivation, and approach]

## Related Issue
Closes #[issue-number]

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Security improvement
- [ ] Documentation
- [ ] Refactoring

## Testing
- [ ] Unit tests added/updated
- [ ] Integration tests added/updated
- [ ] Manual testing performed

## Security Considerations
[Describe any security implications]

## Checklist
- [ ] Code follows the project's coding standards
- [ ] Documentation has been updated
- [ ] All CI checks pass
- [ ] No new `any` types introduced
```

---

## Testing

```bash
# Run all tests
npm run test

# Run with coverage
npm run test:coverage

# Run specific test file
npm run test -- src/lib/crypto/encryption.test.ts

# E2E tests (requires running server)
npm run test:e2e
```

### Testing Standards

- Unit tests for all pure functions in `src/lib/`
- Component tests for UI components using Testing Library
- E2E tests for critical user flows (registration, messaging, federation)
- Coverage threshold: 90% for `src/lib/crypto/`, 80% overall

---

## Documentation

- All public APIs must have JSDoc comments
- Architectural decisions should be documented in `docs/decisions/`
- Documentation PRs are welcome — typos, clarifications, translations
- Keep the README examples runnable and up to date

---

## Getting Help

- **Discord**: [MESH Community](https://discord.gg/meshgrid)
- **GitHub Discussions**: [github.com/meshgrid/mesh-platform/discussions](https://github.com/meshgrid/mesh-platform/discussions)
- **Security**: `security@meshgrid.io`

---

```
╔══════════════════════════════════════════════════════════════╗
║  Thank you for contributing to secure, sovereign            ║
║  communication infrastructure. Every contribution           ║
║  strengthens the mesh.                                      ║
╚══════════════════════════════════════════════════════════════╝
```
