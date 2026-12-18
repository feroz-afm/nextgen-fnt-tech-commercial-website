# Design system

Styles are Tailwind CSS 4. Brand tokens and shared classes are in `src/app/globals.css`.

## Colours

| Role | Hex | Tailwind token |
| --- | --- | --- |
| Primary background | `#080B12` | `deep` |
| Secondary background, panels | `#101827` | `navy` |
| Accent (links, glows, focus) | `#00C8FF` | `pink` (kept as the token name for the main accent) |
| Secondary accent | `#6957FF` | `mag` |
| Text | `#F5F7FA` | `ink` |
| Muted text | `#A0AEC0` | `mute` |
| "Coming soon", placeholder and sample labels | `#F5B544` | `org` |

Use them as Tailwind classes: `text-pink`, `bg-navy`, `border-org/40`.

Gradients run violet → cyan:

- `text-gradient`: gradient text for one or two key words in a heading
- `bg-brand`: gradient fill for primary buttons and accent lines

## Typography

| Use | Font |
| --- | --- |
| Headings | **Space Grotesk** 500–700 (`--font-display`) |
| Body | **Inter** 400–700 (`--font-sans`) |
| Labels, numbers, kickers | **JetBrains Mono** 400–500 (`--font-mono`) |

Fonts load from Google Fonts in `src/app/layout.tsx`, with system fallbacks.

## Shared classes

| Class | What it is |
| --- | --- |
| `container-x` | Centred page width with side padding |
| `btn btn-primary` | Gradient call-to-action button with a cyan glow |
| `btn btn-ghost` | Outline glass button |
| `card` | Glass panel with hover lift |
| `kicker` | Small mono uppercase cyan label above headings |
| `hex-pattern` | Hexagon pattern from the Fikron banner |

## Components

| Component | File | Use |
| --- | --- | --- |
| `HomeHero` | `components/hero/home-hero.tsx` | Home headline, buttons and the 3D sphere |
| `InnovationSphere` | `components/hero/innovation-sphere.ts` | three.js neural sphere: nodes, pulses, orbit rings, particles; follows the pointer |
| `SiteHeader` | `components/site-header.tsx` | Glass sticky navbar, "Let's Talk", mobile menu |
| `PageHero` | `components/page-hero.tsx` | Page title with kicker and glow |
| `SectionHeading` | `components/section-heading.tsx` | Kicker, title and lead for sections |
| `TechCard` / `TechIcon` | `components/tech-card.tsx`, `tech-icon.tsx` | Technology cards with custom icons |
| `FounderCard` | `components/founder-card.tsx` | Founder photo card with blue light |
| `TiltCard` | `components/tilt-card.tsx` | 3D tilt and cursor spotlight on hover |
| `Magnetic` | `components/magnetic.tsx` | Button that leans towards the cursor |
| `ArtLayer` | `components/card-slider/project-art.tsx` | Technical line illustrations when there is no photo |
| `Reveal` | `components/reveal.tsx` | Fades content in on scroll |

## Motion

- Animations use `transform` and `opacity` and last 0.3–0.8 s.
- Reduced motion (`prefers-reduced-motion`): the sphere renders one still frame; reveals, tilt, magnetic buttons and page transitions are off.
- Low-power devices (2 CPU cores or less and 2 GB memory or less) or browsers without WebGL get a CSS sphere instead of three.js.
- The 3D canvas pauses when it is off screen.

## Do and don't

- Do use one gradient word per heading and one primary button per section.
- Do label placeholders and sample content clearly (`org` colour badges).
- Don't add colours without adding them to the `@theme` block first.
- Don't change the company name, logo or tagline.
