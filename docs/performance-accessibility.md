# Performance & accessibility

## Performance

| Technique | Where |
| --- | --- |
| three.js loads only in the browser, after the page text | dynamic `import()` in showcase components |
| 3D rendering pauses off screen and in hidden tabs | `IntersectionObserver` + `document.hidden` in the engine |
| Pixel ratio capped (2 for 3D, 1.5 for the background canvas) | engine and background |
| Fewer background dots on small screens | `animated-background.tsx` |
| Optimised images | `next/image` for the logo and banner |
| Static pages where possible (about, academy, solutions …) | Next.js prerendering |

**Tips:** keep product images under about 300 KB (WebP or JPEG), and real 3D models under about 5 MB.

## Accessibility

| Practice | Example |
| --- | --- |
| Every input has a label | checkout, contact, admin forms |
| Buttons say what they do | "Next robot", "Colour Magenta", "Status for NG-…" |
| Toggle buttons expose their state | `aria-pressed` on colours and add-ons |
| Live updates are announced | `aria-live` on assembly progress and form results |
| Keyboard use | menus open on focus; arrow keys switch robots in the hero |
| Reduced motion respected | all CSS animations, the background and 3D assembly |
| Readable contrast | light text on solid dark panels |
| Decorative graphics hidden from screen readers | `aria-hidden` on backgrounds and icons |

## Before launch

- Run Lighthouse in Chrome DevTools on the home, product and configurator pages.
- Try the site with only the keyboard (Tab, Enter, arrows).
- Try a phone on mobile data to check the first screen appears quickly.
