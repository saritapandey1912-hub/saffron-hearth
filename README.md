# [RESTAURANT NAME] — Immersive Scroll & Flavour-Swipe Restaurant Website

An editorial, mobile-first, 60fps restaurant showcase built with **Vite + React**, **GSAP + ScrollTrigger**, **Lenis** smooth scrolling (synchronized to `gsap.ticker`), and a subtle **Three.js** ember-particle canvas (capped at `dpr <= 1.75` and disabled under `prefers-reduced-motion`).

## Features
- **Hero Video Stage**: Full-bleed looping 8s establishing video with custom typography, quick table reservation trigger, and scroll cue.
- **Interactive Dish Carousel ("Flavour Swipe")**: 6 signature dishes, each living in its own full-screen morphing colour world with giant outlined poster typography, centred transparent hero plate cutout, parallax/gyroscope floating ingredient cutouts, touch/pointer swipe & keyboard/wheel navigation, and direct add-to-order / reserve action.
- **Scroll-Scrubbed Kitchen Cinema**: Pinned GSAP ScrollTrigger section scrubbing through close-up plating footage as editorial story typography reveals in sync.
- **Chef & Hearth Story**: Rounded editorial video frame with ambient candlelit table video and craft narrative.
- **Ambience Gallery, Menu Preview & Table Reservation**: Lazy-loaded WebP gallery, structured placeholder menu, interactive order/reservation drawer & form, and footer with hours & location map preview.

## Media & Prompts
- All generation prompts are documented in [`assets/PROMPTS.md`](./assets/PROMPTS.md).
- Raw Google Flow generations live in [`assets/raw/`](./assets/raw/).
- Web-optimised assets (cropped to remove generator watermarks, transparent WebP cutouts, H.264 MP4 + VP9 WebM videos under 6MB with WebP posters) live in [`public/media/`](./public/media/).
- All asset paths are centralised in [`src/media.js`](./src/media.js) for one-line swapping.

## Running Locally

```bash
pnpm install
pnpm dev
```

To build for production:

```bash
pnpm build
pnpm preview
```
