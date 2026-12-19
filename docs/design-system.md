# Design system

The company pages share one design system with the **ASD Behavior Analysis BD** site: a light paper background, orange actions, blue and teal tints, glass panels that light up and tilt under the mouse, and a CSS 3D cube on every page. A few touches come from **Phitron**: the background grid, the blue mono "typing" line, floating tech tiles, a dark facts card and a hand-drawn underline under a highlighted word.

Styles live in `src/app/globals.css`. Small building blocks live in `src/components/ui/`.

## Colours

Colours are RGB triplets in `:root`, so CSS can add transparency: `rgb(var(--accent) / 0.2)`. Tailwind classes use the same values (`bg-accent/20`).

| Role | Value | Tailwind |
| --- | --- | --- |
| Page background | `#FBFAF8` | `bg-bg` |
| Card surface | `#FFFFFF` | `bg-surface` |
| Raised surface | `#F5F2EE` | `bg-raised` |
| Text | `#181820` | `text-fg` |
| Muted text | `#5C6370` | `text-muted` |
| Lines and borders | `#E6E2DC` | `border-line` |
| Accent (buttons, links) | `#F0640E` orange | `bg-accent`, `text-accent` |
| Accent text on light | `#C2410C` | `text-accent-text` |
| Secondary accent | `#3B6CE6` blue | `text-accent2` |
| Tertiary accent | `#0D9488` teal | `text-teal` |
| Soft tint | `#FFEDDE` | `bg-soft` |
| Dark card (3D, facts) | `#081B3A` navy | `bg-night` |

Colour pairs for icon chips, footer chips and cards: `.c0` orange, `.c1` blue, `.c2` teal, `.c3` violet.
Page tints for title bands: `.tint-orange`, `.tint-blue`, `.tint-teal`, `.tint-violet`.

## Typography

| Use | Font |
| --- | --- |
| Headings | **Space Grotesk** 400–700 |
| Body | **Inter** 400–700 |
| Labels, numbers, kickers | **Geist Mono** 400–500 |
| Bangla text | **Noto Sans Bengali** 400–700 |

Fonts load from Google Fonts in `src/app/layout.tsx`, with system fallbacks. Bangla text automatically uses Noto Sans Bengali (see [i18n.md](i18n.md)).

## Classes

| Class | What it is |
| --- | --- |
| `page-x` | Centred page width (72rem) with side padding |
| `panel` | White card with an orange-blue-teal top rim, pointer light and gentle tilt. Add `no-rim` to hide the rim |
| `btn`, `btn btn-primary` | Outline pill button; solid orange button with a shine on hover |
| `btn-sun` | Phitron-style yellow call to action |
| `eyebrow`, `kicker-line` | Small mono uppercase labels above headings |
| `num-chip`, `icon-chip` | Gradient number and icon tiles that lift in 3D |
| `text-gradient` | Shimmering orange gradient for one highlighted word |
| `scribble` | Blue word with a hand-drawn underline (Phitron) |
| `ghost-text` | Large outlined word behind the hero |
| `grid-paper` | Faint background grid |
| `hero-band`, `title-bar`, `eyebrow-chip` | Inner-page title band, bar and label (use with a `tint-*`) |
| `foot-chip`, `foot-card`, `foot-ico` | Footer and contact chips and cards with a 3D hover lift |
| `field`, `field-label` | Form inputs and labels |

## Components

| Component | File | Use |
| --- | --- | --- |
| `SiteHeader` | `components/site-header.tsx` | Floating glass pill, EN/বাংলা switch, "Let's Talk" |
| `MobileMenu` | `components/mobile-menu.tsx` | Menu panel with one line per page |
| `SiteFooter` | `components/site-footer.tsx` | Coloured footer with chips, cards and the 3D cube |
| `PageShell` | `components/page-shell.tsx` | Inner page frame: tinted band, breadcrumb, cube, contact prompt |
| `Section`, `Block` | `components/ui/section.tsx` | Home sections and inner-page blocks |
| `Scene3D` | `components/ui/scene-3d.tsx` | Turning CSS glass cube with orbs and a ring |
| `Marquee` | `components/ui/marquee.tsx` | Scrolling ticker |
| `Badge` | `components/ui/badge.tsx` | Status labels: Exploring, Coming soon, Placeholder, Sample |
| `PointerFX` | `components/ui/pointer-fx.tsx` | Scroll bar, card light, tilt and magnetic buttons |
| `LangToggle`, `CalmToggle` | `components/ui/` | Language and calm-mode switches |
| `SphereCard` | `components/home/sphere-card.tsx` | Dark card with the interactive three.js sphere |
| `TechCard`, `TechIcon` | `components/tech-card.tsx`, `tech-icon.tsx` | Technology cards and icons |
| `FounderCard` | `components/founder-card.tsx` | Founder photo card |
| `InquiryPanel` | `components/inquiry-panel.tsx` | Pick topics and get a ready email draft |
| `ArtLayer` | `components/project-art.tsx` | Line illustrations when a project has no photo (`tone="light"` or `"dark"`) |

Icons come from `lucide-react`.

## Motion

- Hero lines rise in one after another; cards fade up as they scroll into view.
- Cards tilt a little and light up under the mouse; buttons lean towards the cursor.
- The cube, rings, ticker and floating tiles move slowly.
- **Calm mode** (button at the bottom right) stops all of this, and pauses the 3D sphere. It is on by default when the visitor's device asks for reduced motion, and the choice is remembered.

## The earlier dark pages

The shop, configurator, academy and admin pages keep their original dark look. Their route layouts wrap them in `<Legacy>` (`components/legacy.tsx`), and the `.legacy` rules at the end of `globals.css` restore the old styles there.

## Do and don't

- Do use one highlighted word per heading and one orange button per section.
- Do label placeholders and samples clearly (amber badges).
- Don't add colours without adding them to `:root` and `@theme` first.
- Don't change the company name, logo or tagline.
