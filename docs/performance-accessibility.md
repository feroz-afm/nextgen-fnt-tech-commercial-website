# Performance & accessibility

## Performance

| Technique | Where |
| --- | --- |
| three.js loads only in the browser, after the page text | dynamic `import()` in `sphere-card.tsx` and the showcase components |
| 3D rendering pauses off screen, in hidden tabs and in calm mode | `IntersectionObserver`, `document.hidden` and `paused` in the engines |
| Pixel ratio capped (2 for 3D, 1.5 for the background canvas) | engine and background |
| CSS-only 3D cube instead of WebGL on inner pages | `ui/scene-3d.tsx` |
| Low-power devices get a CSS sphere instead of three.js | `sphere-card.tsx` |
| Both languages in the HTML: switching needs no reload or request | `i18n/T.tsx` |
| Optimised images | `next/image` for the logo, banner and founder photos |
| Static pages where possible (about, academy, solutions …) | Next.js prerendering |

**Tips:** keep product images under about 300 KB (WebP or JPEG), and real 3D models under about 5 MB.

## Accessibility

| Practice | Example |
| --- | --- |
| Every input has a label | checkout, contact, admin forms |
| Buttons say what they do | "Next robot", "Colour Magenta", "Status for NG-…" |
| Toggle buttons expose their state | `aria-pressed` on filters, topics, language and calm mode |
| Live updates are announced | `aria-live` on assembly progress and form results |
| Keyboard use | menus open on focus; arrow keys switch robots in the hero |
| Calm mode and reduced motion | a switch on every page stops animation, tilt and 3D motion |
| Language switch | `EN / বাংলা` buttons with `aria-pressed`; `<html lang>` updates |
| Readable contrast | dark text on light panels; orange buttons with dark text |
| Decorative graphics hidden from screen readers | `aria-hidden` on backgrounds and icons |

## Before launch

- Run Lighthouse in Chrome DevTools on the home, technologies and contact pages.
- Try the site with only the keyboard (Tab, Enter, arrows).
- Try a phone on mobile data to check the first screen appears quickly.
