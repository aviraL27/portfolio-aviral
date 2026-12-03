# Design System & Style Specification (`style.md`)

> Aesthetic direction: **Hermes Agent (Nous Research)** midnight cobalt printmaking meets **Impeccable** typographic discipline, **piyushgarg.dev** editorial structure, and **recent.design** curated motion showcase.

---

## 1. Color Palette & Theme Tokens

### Dark Mode (Default — Midnight Cobalt)
| Token | Value | Role |
| :--- | :--- | :--- |
| `--bg-obsidian` | `#0B0D1D` | Primary page canvas |
| `--bg-surface` | `#121528` | Alternating section surface |
| `--bg-well` | `#0E1226` | Card and terminal container wells |
| `--bg-elevated` | `#171B34` | Secondary interactive button surfaces |
| `--accent-cobalt` | `#0B24FB` | Perimeter viewport frame, active terminal tabs, pinned CTA, oversized footer |
| `--accent-cobalt-hover` | `#1E37FF` | Hover state for primary cobalt buttons |
| `--accent-cobalt-soft` | `#4F6BFF` | Links, FAQ titles, live pulse indicator |
| `--ink-cream` | `#E8DCC4` | Warm engraving accent, peak heatmap swatch, metric pills |
| `--ink-primary` | `#FFFFFF` | Headings and active text |
| `--ink-text` | `#D6DAE6` | Body copy |
| `--ink-muted` | `#8E93A6` | Eyebrows, metadata, subtitles |
| `--rule-hairline` | `rgba(200, 204, 216, 0.11)` | Section borders and card outlines |
| `--rule-edge` | `rgba(200, 204, 216, 0.24)` | Dashed FAQ dividers and emphasized rules |

### Light Mode (Archival Paper Inversion)
| Token | Value | Role |
| :--- | :--- | :--- |
| `--bg-obsidian` | `#F7F6F2` | Warm archival paper background |
| `--bg-surface` | `#EFECE4` | Alternating section paper tint |
| `--bg-well` | `#FFFFFF` | Raised card surfaces |
| `--ink-primary` | `#0D1021` | High-contrast ink |
| `--accent-cobalt` | `#0B24FB` | Preserved brand perimeter and active accents |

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

## 3. Spatial Grid, Framing & Surfaces
- **Perimeter Viewport Frame**: Fixed `6px` (`4px` on `<640px`) `#0B24FB` frame pinning all four screen edges (`z-index: 60`, `pointer-events: none`).
- **Section Cadence**: `--section-pad: clamp(72px, 8vw, 120px)`.
- **Container Widths**:
  - Showcase & Grid sections: `max-width: 1200px` (`.shell-container`).
  - Editorial reading column (Identity, Heatmap, Highlights, Stack, FAQs): `max-width: 820px` (`.editorial-container`).
- **Corner Radii**: Architectural `3px` (`--radius-sm`) for cards/buttons/terminals and `8px` (`--radius-md`) for modals; `999px` reserved strictly for filter pills and status dots.
- **Paper Grain**: `3.2%` opacity SVG fractal noise overlay across viewport.

---

## 4. Motion, Hashing & Procedural Textures
- **Smooth Scroll**: **Lenis** (`lerp: 0.085`, `smoothWheel: true`, `syncTouch: false` so mobile touch scrolling stays native and responsive). Disabled automatically when `prefers-reduced-motion: reduce` is active.
- **Identity Hashing (`HashScrambleText`)**: Cycles between `apocalypse` and `aviral` using progressive left-to-right glyph resolution (`0123456789abcdef#$%&*_<>/[]`) inside a fixed `10ch` width slot to guarantee zero horizontal layout shift.
- **ASCII Portrait Canvas (`ProfileAndAscii`)**: Samples `/media/my-pic.jpg` luminance onto an offscreen canvas (` .:-=+*#%@` character ramp) and renders Cobalt + Cream glyphs with pointer/touch ripple illumination and `ASCII` / `HALFTONE` / `ORIGINAL` modes.
- **Viewport Video Budget (`LazyVideo`)**: All 9 `.mp4` loops use `IntersectionObserver` (`threshold: 0.15`) to play only when visible and `preload="metadata"` to minimize mobile cellular bandwidth.
