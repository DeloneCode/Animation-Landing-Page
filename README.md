# Studio — Animated Landing Page

A minimalist landing page built with React, Vite, and GSAP. Features a Solari split-flap board headline, custom cursor, SVG text animations, magnetic 3D feature cards, and scroll-triggered transitions throughout.

## Preview

![Landing Page](./artifacts/landing/public/og.png)

## Features

- **Solari / Split-Flap Board** — Hero H1 that cycles through words character by character, simulating a vintage departure board with per-character GSAP flip animations
- **Custom Cursor** — Dual-layer cursor (dot + ring follower) with `mix-blend-mode: difference`. Expands on interactive elements and transforms into a context cursor inside the features section
- **SVG Text Stroke Animations** — Section headings draw themselves on scroll using animated `stroke-dashoffset`, then fade their fill in
- **Magnetic Feature Cards** — 3D perspective tilt + radial glow that tracks mouse position, driven entirely by GSAP
- **Scroll-Triggered Entrances** — Every section uses `ScrollTrigger` for staggered reveals
- **Animated Count-Up Stats** — Numbers animate from zero when scrolled into view
- **Dual-Speed Marquee** — Two rows of capability tags scrolling in opposite directions
- **Fully Responsive** — Cursor hidden on touch devices, layouts adapt from mobile to desktop

## Tech Stack

| Layer | Tech |
|---|---|
| Framework | React 19 + Vite 7 |
| Language | TypeScript |
| Animations | GSAP 3 + ScrollTrigger |
| Styling | Tailwind CSS v4 |
| Routing | Wouter |
| Monorepo | pnpm workspaces |

## Project Structure

```
.
├── artifacts/
│   ├── landing/          # React + Vite frontend (this page)
│   │   └── src/
│   │       ├── components/
│   │       │   ├── CustomCursor.tsx        # Dual-layer GSAP cursor
│   │       │   ├── SolariBoard.tsx         # Split-flap H1 animation
│   │       │   ├── SVGTextAnimation.tsx    # Stroke draw-on animation
│   │       │   ├── MagneticFeatureCard.tsx # 3D tilt + glow cards
│   │       │   ├── HeroSection.tsx
│   │       │   ├── FeaturesSection.tsx     # Custom cursor zone
│   │       │   ├── ProcessSection.tsx
│   │       │   ├── StatsSection.tsx        # Count-up numbers
│   │       │   ├── MarqueeSection.tsx      # Dual marquee track
│   │       │   ├── ContactSection.tsx
│   │       │   └── Navbar.tsx
│   │       └── pages/
│   │           └── Landing.tsx
│   └── api-server/       # Express 5 API (health check)
├── lib/
│   ├── api-spec/         # OpenAPI 3.1 spec + Orval codegen
│   ├── api-client-react/ # Generated React Query hooks
│   ├── api-zod/          # Generated Zod schemas
│   └── db/               # Drizzle ORM + PostgreSQL
├── scripts/              # Utility scripts
└── pnpm-workspace.yaml
```

## Getting Started

### Prerequisites

- Node.js 20+
- pnpm 9+

### Install

```bash
pnpm install
```

### Develop

```bash
# Landing page (http://localhost:PORT)
pnpm --filter @workspace/landing run dev

# API server
pnpm --filter @workspace/api-server run dev
```

### Build

```bash
pnpm run build
```

### Typecheck

```bash
pnpm run typecheck
```

## Animation Details

### Solari Board

Each character is an independent component. On word change, GSAP animates a `rotateX` flip through random intermediate characters before landing on the target letter — mimicking the mechanical sound and motion of real split-flap displays.

### Custom Cursor

The dot follows the mouse with a `0.1s` GSAP tween. The ring follower uses a manual `requestAnimationFrame` lerp loop for a natural lag. Inside the features section, both cursors are hidden and replaced by a section-local circular cursor.

### SVG Text Stroke

Text elements use `stroke-dasharray: 1500` and animate `stroke-dashoffset` from 1500 to 0 via `ScrollTrigger`. Fill opacity animates separately with a slight delay for a two-phase reveal.

### Magnetic Cards

On `mousemove`, the card's `rotateX` and `rotateY` are calculated relative to its center and applied via GSAP with `transformPerspective`. On `mouseleave`, an `elastic.out` ease snaps it back.

## License

MIT
