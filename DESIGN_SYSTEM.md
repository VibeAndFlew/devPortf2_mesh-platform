# MESH Design System

> Secure dark command interface — green encryption accents, terminal-aesthetic communication

```
╔══════════════════════════════════════════════════════════════╗
║  DESIGN SYSTEM REFERENCE  v1.0                              ║
║  Theme: Secure dark command interface                       ║
║  Accent: #22c55e · green encryption aesthetic               ║
╚══════════════════════════════════════════════════════════════╝
```

## Table of Contents

- [Design Principles](#design-principles)
- [Color Palette](#color-palette)
- [Typography](#typography)
- [Spacing & Grid](#spacing--grid)
- [Component Tokens](#component-tokens)
- [Dark Mode](#dark-mode)
- [Animation](#animation)
- [Iconography](#iconography)

---

## Design Principles

1. **Security as UX** — cryptographic operations are visualized, not hidden. Every lock, key exchange, and encryption cycle is exposed as a design element
2. **Terminal Aesthetic** — monospace-optimized UI with command-line rhythms. Information density without clutter
3. **Green-on-Dark Legacy** — inspired by green phosphor terminals, modernized with accessibility-driven contrast ratios
4. **Tactical Density** — maximize information per pixel. Security operators need data at a glance, not white space
5. **Motion with Purpose** — animation communicates state transitions: encryption, message delivery, threat detection

---

## Color Palette

### Core Colors

| Token | Hex | Usage |
|---|---|---|
| `--mesh-bg-primary` | `#050a05` | Main background (deep command black) |
| `--mesh-bg-secondary` | `#0a120a` | Sidebar, cards, elevated surfaces |
| `--mesh-bg-tertiary` | `#0f1a0f` | Hover states, active surfaces |
| `--mesh-bg-elevated` | `#142014` | Modals, dropdowns, popovers |
| `--mesh-border` | `#1a2a1a` | Default borders, dividers |
| `--mesh-border-accent` | `#22c55e33` | Accent borders, focus rings |

### Green Accent Palette

| Token | Hex | Usage |
|---|---|---|
| `--mesh-accent` | `#22c55e` | Primary accent — encryption indicators, active states |
| `--mesh-accent-dim` | `#16a34a` | Hover, muted accent states |
| `--mesh-accent-bright` | `#4ade80` | Highlights, glow effects |
| `--mesh-accent-glow` | `#22c55e1a` | Subtle glow on focus/frames |
| `--mesh-success` | `#22c55e` | Encryption confirmed, delivery success |
| `--mesh-warning` | `#eab308` | Certificate expiry, key rotation warnings |
| `--mesh-error` | `#ef4444` | Decryption failure, security breach alerts |
| `--mesh-info` | `#3b82f6` | System messages, informational toasts |

### Text Colors

| Token | Hex | Usage |
|---|---|---|
| `--mesh-text-primary` | `#e8f5e9` | Primary text (light green-white) |
| `--mesh-text-secondary` | `#a5d6a7` | Secondary text, labels |
| `--mesh-text-muted` | `#4a7c4a` | Muted text, placeholders |
| `--mesh-text-accent` | `#22c55e` | Accent text, highlighted terms |

---

## Typography

### Font Family Stack

```css
--font-mono: 'JetBrains Mono', 'Fira Code', 'Cascadia Code',
             'IBM Plex Mono', 'Source Code Pro', 'Consolas',
             'Courier New', monospace;

--font-sans: 'Inter', 'SF Pro Display', -apple-system,
             'Segoe UI', Roboto, sans-serif;
```

### Type Scale

| Level | Size | Weight | Line Height | Font |
|---|---|---|---|---|
| Hero (h1) | 2.25rem (36px) | 700 | 1.2 | Mono |
| Heading 1 | 1.875rem (30px) | 700 | 1.3 | Mono |
| Heading 2 | 1.5rem (24px) | 600 | 1.3 | Mono |
| Heading 3 | 1.25rem (20px) | 600 | 1.4 | Mono |
| Heading 4 | 1.125rem (18px) | 600 | 1.4 | Mono |
| Body | 0.875rem (14px) | 400 | 1.6 | Mono |
| Body Small | 0.75rem (12px) | 400 | 1.5 | Mono |
| Caption | 0.625rem (10px) | 500 | 1.4 | Sans |
| Code | 0.8125rem (13px) | 400 | 1.5 | Mono |

### Letter Spacing

| Context | Tracking |
|---|---|
| Headings | -0.02em |
| Body text | -0.01em |
| Code blocks | 0 |
| ALL CAPS labels | 0.05em |
| Security/status indicators | 0.08em |

---

## Spacing & Grid

### Spacing Scale

| Token | Rem | px |
|---|---|---|
| `--mesh-space-1` | 0.25rem | 4px |
| `--mesh-space-2` | 0.5rem | 8px |
| `--mesh-space-3` | 0.75rem | 12px |
| `--mesh-space-4` | 1rem | 16px |
| `--mesh-space-5` | 1.25rem | 20px |
| `--mesh-space-6` | 1.5rem | 24px |
| `--mesh-space-8` | 2rem | 32px |
| `--mesh-space-10` | 2.5rem | 40px |
| `--mesh-space-12` | 3rem | 48px |
| `--mesh-space-16` | 4rem | 64px |

### Grid System

- **Base grid**: 12 columns, 16px gutter
- **Content max-width**: 1280px
- **Sidebar width**: 256px (collapsible to 64px icon-only)
- **Terminal width**: 100% — information density drives layout

---

## Component Tokens

### Border Radius

| Token | Value |
|---|---|
| `--mesh-radius-sm` | 4px |
| `--mesh-radius-md` | 6px |
| `--mesh-radius-lg` | 8px |
| `--mesh-radius-xl` | 12px |
| `--mesh-radius-full` | 9999px |

### Shadows

| Token | Value |
|---|---|
| `--mesh-shadow-sm` | `0 1px 2px 0 rgba(0,0,0,0.4)` |
| `--mesh-shadow-md` | `0 4px 6px -2px rgba(0,0,0,0.5)` |
| `--mesh-shadow-lg` | `0 10px 15px -3px rgba(0,0,0,0.6)` |
| `--mesh-shadow-glow` | `0 0 20px rgba(34,197,94,0.15)` |

### Z-Index Scale

| Token | Value |
|---|---|
| `--mesh-z-base` | 0 |
| `--mesh-z-dropdown` | 50 |
| `--mesh-z-sticky` | 100 |
| `--mesh-z-modal` | 200 |
| `--mesh-z-toast` | 300 |
| `--mesh-z-tooltip` | 400 |

---

## Dark Mode

MESH is **dark mode only** by security design principle:

- Reduced blue light exposure for extended operations
- Green-on-dark provides maximum contrast for security-critical information
- Eliminates the accessibility risk of incomplete dark mode implementations
- Terminal-aesthetic consistency across all surfaces

---

## Animation

### Timing

| Token | Duration |
|---|---|
| `--mesh-duration-instant` | 0ms |
| `--mesh-duration-fast` | 100ms |
| `--mesh-duration-normal` | 200ms |
| `--mesh-duration-slow` | 300ms |
| `--mesh-duration-encryption` | 500ms |

### Easing

| Token | Curve |
|---|---|
| `--mesh-ease-out` | cubic-bezier(0.16, 1, 0.3, 1) |
| `--mesh-ease-in` | cubic-bezier(0.4, 0, 1, 1) |
| `--mesh-ease-spring` | cubic-bezier(0.34, 1.56, 0.64, 1) |

### Motion Purpose

| Context | Animation | Duration |
|---|---|---|
| Encryption indicator | Fade + scale pulse | 500ms |
| Message sent | Slide-up + opacity | 200ms |
| Security alert | Red glow flash | 300ms |
| Key exchange | Rotating key icon | 500ms |
| Sidebar collapse | Width transition | 200ms |
| Modal open | Scale + fade | 200ms |
| Toast notification | Slide-in right | 300ms |

---

## Iconography

- **Library**: [Lucide React](https://lucide.dev)
- **Style**: Stroke-based, 1.5px stroke width
- **Size scale**: 16px (inline), 20px (default), 24px (large), 32px (hero)
- **Color**: Inherits text color, accent on active/encrypted states
- **Encryption icons**: Padlock variants indicate encryption state:
  - `Lock` — encrypted
  - `LockOpen` — unencrypted (warning state)
  - `Key` — key exchange in progress
  - `Shield` — verified identity
  - `ShieldAlert` — unverified/risked identity
