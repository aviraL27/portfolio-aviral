# Design System & Style Specification (`style.md`)

> Aesthetic direction: **Hermes Agent** warm cashmere & editorial printmaking meets **Impeccable** typographic discipline and **piyushgarg.dev** structure.

---

## 1. Color Palette & Theme Tokens

### Daylight Mode (Default — Warm Cashmere, Dusty Rose & Plum Umber)
| Token | Value | Role |
| :--- | :--- | :--- |
| `--bg-obsidian` | `#F4EDE8` | Warm cashmere primary canvas |
| `--bg-surface` | `#EBE1DA` | Alternating blush limestone section surface |
| `--bg-well` | `#FCF8F5` | Raised soft alabaster cards |
| `--bg-elevated` | `#E5D6CF` | Champagne-blush metric pills and hover surfaces |
| `--accent` | `#9F4850` | Dusty rose-clay active tabs, pinned CTA, mode toggles, FAQ titles |
| `--accent-hover` | `#883B42` | Hover state for primary rose-clay buttons |
| `--accent-soft` | `#6B3E4B` | Deep fig-plum links and subtle emphasis |
| `--accent-secondary` | `#6B3E4B` | Stack quadrant icons and live status indicator |
| `--accent-ink` | `#FCF8F5` | Soft alabaster text on `--accent` surfaces |
| `--footer-bg` | `#59333E` | Deep fig-plum oversized footer |
| `--ink-cream` | `#F4EDE8` | Warm cashmere badge text on dark frames |
| `--ink-primary` | `#261A1E` | Deep plum-umber headings |
| `--ink-text` | `#453238` | Warm umber body copy |
| `--ink-muted` | `#725D63` | Mauve-taupe eyebrows and metadata |
| `--rule-hairline` | `rgba(38, 26, 30, 0.11)` | Section borders and card outlines |
| `--rule-edge` | `rgba(38, 26, 30, 0.23)` | Dashed FAQ dividers and emphasized rules |

### Warm Night Mode (Toggle — Plum-Cocoa & Warm Rose)
| Token | Value | Role |
| :--- | :--- | :--- |
| `--bg-obsidian` | `#1B1416` | Plum-cocoa canvas |
| `--bg-surface` | `#241B1E` | Roasted cocoa alternating surface |
| `--bg-well` | `#2B2024` | Raised card wells |
| `--ink-primary` | `#F6EFF0` | Warm ivory ink |
| `--accent` | `#D47E84` | Warm rose active tabs and controls |
| `--accent-ink` | `#1B1416` | Deep plum-cocoa text on active controls |
| `--footer-bg` | `#382128` | Deep plum-cocoa footer |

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
- **ASCII Portrait Canvas (`ProfileAndAscii`)**: Samples `/media/my-pic.jpg` luminance onto an offscreen canvas (` .:-=+*#%@` character ramp) and renders warm cashmere (`#F4EDE8`), champagne (`#D6BCAA`), and dusty rose (`#C87278` / `#B35C63`) glyphs over `#1F171A` with pointer/touch ripple illumination and `ASCII` / `HALFTONE` / `ORIGINAL` modes.
- **Viewport Video Budget (`LazyVideo`)**: All 7 `.mp4` loops use `IntersectionObserver` (`threshold: 0.15`) to play only when visible and `preload="metadata"` to minimize mobile cellular bandwidth.
