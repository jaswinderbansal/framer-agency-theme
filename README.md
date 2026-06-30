# Framer Digital Agency Theme

A bold, kinetic React + Framer Motion theme built for digital agency and
studio sites: dark-first palette with one hot accent, an oversized display
typeface, and two signature interactions — a magnetic CTA button and an
infinite marquee ticker.

## What's inside

```
src/
  theme/
    tokens.js          Color, type, space, radius tokens (JS)
    variables.css      The same tokens as CSS custom properties
  motion/
    presets.js         Kinetic motion variants & transitions
  components/
    MagneticButton.jsx  Signature cursor-attracted CTA
    Marquee.jsx          Signature infinite ticker
    Hero.jsx             Full-bleed dark hero with staged reveal
    RevealText.jsx        Line-by-line masked text reveal
    WorkCard.jsx          Portfolio / case-study grid tile
    ServiceRow.jsx        Numbered expandable service row
    Navbar.jsx             Transparent sticky nav with magnetic CTA
  index.js              Barrel export
example/
  App.jsx               Full landing page assembled from the theme
```

## Install

Copy `src/` into your project (e.g. `src/theme/`). Peer dependencies:

```bash
npm install framer-motion
```

Load **Space Grotesk** and **Inter** (e.g. via Google Fonts) — the theme's
type pairing is part of its identity:

```html
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
```

## Usage

```jsx
import { Hero, Marquee, MagneticButton } from './theme/src';

function Landing() {
  return (
    <>
      <Hero
        eyebrow="Digital Product Studio"
        headline="We build brands that move."
        subhead="Brand, product, and web work for ambitious founders."
        ctaLabel="See our work"
      />
      <Marquee speed={26}>BRAND — PRODUCT — WEB — MOTION</Marquee>
      <MagneticButton>Start a project</MagneticButton>
    </>
  );
}
```

Import `src/theme/variables.css` once at your app root (already wired into
`src/index.js`).

## Design tokens

| Token | Value | Use |
|---|---|---|
| `colors.ink` | `#0B0B0C` | Primary background |
| `colors.paper` | `#F4F2EC` | Primary text on dark |
| `colors.paperMuted` | `#A7A59C` | Secondary text on dark |
| `colors.accent` | `#FF4314` | CTAs, links, underlines, the one hot color |
| `colors.pulse` | `#D6FF3F` | Sparing secondary accent for hover/active states |
| `colors.line` | `#242325` | Hairlines, dividers |

Display type is **Space Grotesk**, tight tracking (`-0.04em`), used at large
sizes (up to `5.5rem`) for headlines. Body copy is **Inter**. **JetBrains
Mono**, uppercase with wide tracking, is reserved for eyebrows and small
labels — the `.eyebrow` utility class in `variables.css` applies this.

## Signature interactions

- **MagneticButton** — the CTA's label is pulled toward the cursor within its
  bounds and springs back on mouse-leave. This is the theme's single most
  memorable motion moment; use it for primary CTAs only so it stays special.
- **Marquee** — an infinite horizontal ticker for client logos, a service
  list, or a repeated statement line. Runs at constant linear speed.

Other components (`Hero`, `RevealText`, `WorkCard`, `ServiceRow`) use the
shared `easeKinetic` / `easeSharp` curves from `motion/presets.js` so the
whole page feels like one motion language, not a pile of separate effects.

## Customizing

1. Swap `colors.accent` to retheme the whole site's energy in one place.
2. Swap the display font in `tokens.js` / `variables.css` — the headline
   treatment is the brand's loudest signal.
3. Tune `motion/presets.js` `durations` and the magnetic `strength` prop to
   make interactions snappier or calmer.

## Example

`example/App.jsx` assembles a full one-page agency site: nav, hero, marquee,
work grid, services accordion, and a closing CTA section.
