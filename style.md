# Design System & Style Specification (`style.md`)

> Aesthetic direction: **Hermes Agent** monochrome editorial printmaking meets **Impeccable** typographic discipline and **piyushgarg.dev** structure.

---

## 1. Color Palette & Theme Tokens

### Dark Mode (Default — Monochrome Ink & Archival Cream)
| Token | Value | Role |
| :--- | :--- | :--- |
| `--bg-obsidian` | `#09090B` | Primary page canvas |
| `--bg-surface` | `#111114` | Alternating section surface |
| `--bg-well` | `#0D0D10` | Card and terminal container wells |
| `--bg-elevated` | `#1A1A1F` | Secondary interactive button surfaces and metric pills |
| `--accent` | `#E8DCC4` | Active terminal tabs, pinned CTA, mode toggles |
| `--accent-hover` | `#F3EAD8` | Hover state for primary cream buttons |
| `--accent-soft` | `#E8DCC4` | Links, FAQ titles, scroll hairline, live pulse indicator |
| `--accent-ink` | `#09090B` | High-contrast dark ink on `--accent` surfaces |
| `--footer-bg` | `#101014` | Oversized archival charcoal footer |
| `--ink-cream` | `#E8DCC4` | Warm engraving accent, peak heatmap swatch, metric pills |
| `--ink-primary` | `#FFFFFF` | Headings and active text |
| `--ink-text` | `#D8D8DF` | Body copy |
| `--ink-muted` | `#8E8E99` | Eyebrows, metadata, subtitles |
| `--rule-hairline` | `rgba(228, 228, 234, 0.11)` | Section borders and card outlines |
| `--rule-edge` | `rgba(228, 228, 234, 0.24)` | Dashed FAQ dividers and emphasized rules |

### Light Mode (Archival Paper Inversion)
| Token | Value | Role |
| :--- | :--- | :--- |
| `--bg-obsidian` | `#F7F6F2` | Warm archival paper background |
| `--bg-surface` | `#EFECE4` | Alternating section paper tint |
| `--bg-well` | `#FFFFFF` | Raised card surfaces |
| `--ink-primary` | `#0D0D10` | High-contrast ink |
| `--accent` | `#111114` | Obsidian ink active tabs and controls |
| `--accent-ink` | `#FFFFFF` | White text on dark obsidian active controls |

---

## 2. Typography & Scale (Impeccable Rhythm)

| Role | Family | Scale / Line-Height / Tracking |
| :--- | :--- | :--- |
| **Display Hero** | `Alumni Sans` | `clamp(3.35rem, 6.8vw, 6.25rem)` / `0.94` / `-0.01em` |
| **Display Section** | `Alumni Sans` | `clamp(2.4rem, 4.2vw, 3.6rem)` / `1.02` / `-0.005em` |
| **Body Copy** | `Albert Sans` | `1rem (16px)` / `1.65` / `0` |
| **Eyebrow / Mono Tag** | `JetBrains Mono` | `0.6875rem (11px)` / `1.2` / `0.14em` uppercase |
| **Terminal / Stats** | `JetBrains Mono` | `0.75rem (12px)` / `1.5` / `tabular-nums` |

---

## 3. Spatial Grid & Surfaces
- **Section Cadence**: `--section-pad: clamp(72px, 8vw, 120px)`.
- **Container Widths**:
  - Showcase & Grid sections: `max-width: 1200px` (`.shell-container`).
  - Editorial reading column (Identity, Heatmap, Stack, FAQs): `max-width: 820px` (`.editorial-container`).
- **Corner Radii**: Architectural `3px` (`--radius-sm`) for cards/buttons/terminals and `8px` (`--radius-md`) for modals; `999px` reserved strictly for filter pills and status dots.
- **Paper Grain**: `3.2%` opacity SVG fractal noise overlay across viewport.

---

## 4. Motion, Hashing & Procedural Textures
- **Smooth Scroll**: **Lenis** (`lerp: 0.085`, `smoothWheel: true`, `syncTouch: false` so mobile touch scrolling stays native and responsive). Disabled automatically when `prefers-reduced-motion: reduce` is active.
- **Identity Hashing (`HashScrambleText`)**: Cycles between `apocalypse` and `aviral` using progressive left-to-right glyph resolution (`0123456789abcdef#$%&*_<>/[]`) inside a fixed `10ch` width slot to guarantee zero horizontal layout shift.
- **ASCII Portrait Canvas (`ProfileAndAscii`)**: Samples `/media/my-pic.jpg` luminance onto an offscreen canvas (` .:-=+*#%@` character ramp) and renders archival cream + monochrome silver/graphite glyphs with pointer/touch ripple illumination and `ASCII` / `HALFTONE` / `ORIGINAL` modes.
- **Viewport Video Budget (`LazyVideo`)**: All 7 `.mp4` loops use `IntersectionObserver` (`threshold: 0.15`) to play only when visible and `preload="metadata"` to minimize mobile cellular bandwidth.
