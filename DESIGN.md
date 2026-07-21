# DESIGN.md

## Color strategy
Restrained — tinted neutrals + near-white text. No color accent in the UI chrome itself. Color enters only through the showcased work thumbnails.

## Scene sentence
A creative director reviewing designer portfolios on a large monitor in a well-lit studio or home office — assessing aesthetic sensibility and range before deciding to reach out.

## Theme
Dark. Design work reads better against dark grounds; this choice signals considered taste, not convention.

## Colors

All values in OKLCH. Hex approximations for tooling.

| Role | OKLCH | Hex | Usage |
|---|---|---|---|
| `base` | `oklch(0.075 0.006 265)` | `#0b0c13` | Page background |
| `raised` | `oklch(0.10 0.007 265)` | `#111219` | Elevated surfaces, hover backgrounds |
| `overlay` | `oklch(0.14 0.008 265)` | `#17181f` | Modals, popovers |
| `subtle` | `oklch(0.18 0.009 265)` | `#1d1e27` | Subtle differentiators |
| `border` | `oklch(0.22 0.010 265)` | `#252636` | Default borders, dividers |
| `border-strong` | `oklch(0.30 0.012 265)` | `#353648` | Prominent borders |
| `muted` | `oklch(0.45 0.012 265)` | `#50516a` | Tertiary text, labels |
| `secondary` | `oklch(0.62 0.012 265)` | `#8c8ea6` | Secondary text, metadata |
| `primary` | `oklch(0.95 0.007 265)` | `#ecedf4` | Primary text, headings |

All neutrals share hue 265 (blue-charcoal direction), preventing flat grey and giving the dark palette cohesion.

`border-strong` is for borders/dividers only — never for text or icon strokes. Against the `base`/`overlay` backgrounds it reads as near-invisible. Low-emphasis text and icons (sequence labels, connector arrows, micro-copy) use `secondary` as the floor; drop to `muted` only for text sitting on a lighter surface (e.g. `subtle`/`overlay`).

## Typography

Font: Inter (variable weight, loaded from rsms.me/inter)

| Step | Size | Weight | Tracking | Usage |
|---|---|---|---|---|
| Display | clamp(4rem, 14vw, 12rem) | 800 | -0.05em | Hero name |
| H1 | clamp(2.25rem, 5vw, 4.5rem) | 700 | -0.03em | Section hero headings |
| H2 | clamp(1.5rem, 3vw, 2.25rem) | 600 | -0.025em | Section headings |
| Body-lg | 1.125rem | 400 | -0.01em | Lead paragraphs |
| Body | 1rem | 400 | -0.005em | Standard text |
| Label | 0.75rem | 500 | 0.06em | Tags, categories (uppercase) |

Body line length: max 65ch.

## Spacing rhythm

Vertical section padding: `clamp(6rem, 10vw, 10rem)`
Content gutter: `clamp(1.5rem, 5vw, 2.5rem)`
Max content width: 1200px

## Motion

Easing: `cubic-bezier(0.22, 1, 0.36, 1)` (ease-out-quint) for all reveals.
Duration: 0.5–0.7s for scroll reveals, 0.2–0.3s for micro-interactions.
No bounce, no elastic, no spring physics.

Scroll reveals: `opacity: 0, y: 24` → `opacity: 1, y: 0`
Stagger: 80–100ms between siblings.
Entry animations: `delay: 0.2s` on first render.

## Components

### Nav
Fixed. Transparent at top. After 60px scroll: `background: rgba(11,12,19,0.9)` + `backdrop-filter: blur(12px)` + `border-bottom: 1px solid border`.

### Project row
Full-width row, `border-bottom: 1px solid border`. Two-column on desktop (65/35 split). Left: number, title, description, tags. Right: year, category, visual swatch. Hover: `background: raised`, title brightens, arrow reveals.

### Visual swatch
Dark gradient rectangle, `border-radius: 12px`, aspect-ratio 16/9 (desktop) or 3/2 (mobile). Each project has a distinct hue direction, very desaturated.

### Sequence label + connector arrow
Used between stacked artifacts (e.g. Initial → Iteration in a delivery sequence). Label: `text-xs font-medium`, `0.7rem`, `secondary`, uppercase, `letter-spacing: 0.06em`. Arrow: 18px SVG, `stroke: secondary`, `stroke-width: 1.5`. Divider line above the arrow: 1px, `border-strong`. Keep the divider at `border-strong` (a structural line, not text) while the label and arrow itself sit at `secondary`.

### Inline icon + label
Small SVG icons paired with a text label (model/agent identifiers, trait markers) render at a single shared size — `16px` — regardless of which panel they appear in. Stroke width `1.1`. Don't vary icon size by context; vary color/opacity instead to signal state (active vs. deprecated).

### Pill badge
Status/category tags (`Current`, `Deprecated`, `AI Agent`, etc.): `rounded-full`, `text-xs` (no font-size override), `padding: 0.125rem 0.5rem` (`py-0.5 px-2`), `letter-spacing: 0.03em`. Accent variant: `background: {accent}14`, `color: accent`, `border: 1px solid {accent}2e`. Neutral/deprecated variant: `background: subtle`, `color: muted`, `border: 1px solid border`. All badges in a given view share these exact paddings — don't shrink one badge relative to its sibling.

### Trait / capability chip
Short (1–3 word) descriptors rendered as wrapping pills below a heading, replacing prose bullet lists: `rounded-full`, `text-xs`, `padding: 0.25rem 0.5rem` (`py-1 px-2`), same accent/neutral fill rule as the pill badge above. Prefer 2–3 chips over a 5-line bulleted list — chips are for scanning, not reading.
