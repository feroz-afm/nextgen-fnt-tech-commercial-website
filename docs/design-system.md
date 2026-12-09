# Design system

Styles are Tailwind CSS 4. Brand tokens and shared classes are in `src/app/globals.css`.

## Colours

| Token | Hex | Use |
| --- | --- | --- |
| `navy` | `#1d1e4b` | Panels, gradients |
| `deep` | `#12133a` | Page base |
| `mag` | `#d43fd9` | Gradient start, accents |
| `pink` | `#ff4f86` | Links, kickers, focus |
| `org` | `#ffa04d` | Gradient end, "coming soon" |
| `mute` | `#c3c5e8` | Secondary text |

Use them as Tailwind classes: `text-pink`, `bg-deep`, `border-org/40`.

The brand gradient (magenta → pink → orange) comes from the logo. Use it through:

- `text-gradient`: gradient text, for one or two key words in a heading
- `bg-brand`: gradient fill, for primary buttons, badges and progress bars

## Typography

- Font: **Poppins** (400–800), loaded from Google Fonts.
- Headings: `font-extrabold tracking-tight`. Page titles `text-4xl sm:text-6xl`.
- Body: 16px, `text-mute` for secondary text.

## Shared classes

| Class | What it is |
| --- | --- |
| `container-x` | Centred page width (max 72rem) with side padding |
| `btn btn-primary` | Gradient call-to-action button |
| `btn btn-ghost` | Outline button |
| `card` | Solid blurred panel with hover lift |
| `glass` | Glass panel (admin) |
| `kicker` | Small uppercase pink label above headings |
| `neon-card` + `neon-inner` | Card with a light running round the border (admin login) |
| `float-field` | Underlined input with a floating label |
| `hex-pattern` | Hexagon pattern from the Fikron banner |

## Components

- `PageHero`: page title with kicker, hex pattern and glow
- `Reveal`: fades content in on scroll
- `SocialLinks` / `FacebookIcon`: social page links
- `CardSlider`: full-width card-opening slider

## Motion

- Keep animations smooth and short (0.3–0.8 s), using `transform` and `opacity`.
- All animations stop when the visitor's device asks for reduced motion (`prefers-reduced-motion`).

## Do and don't

- Do use the gradient sparingly: one gradient word per heading, one primary button per section.
- Do keep text on solid panels (`card`) when it sits over the animated background.
- Don't add new colours without adding them to the `@theme` block first.
