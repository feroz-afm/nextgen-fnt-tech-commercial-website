# Background, motion and calm mode

The light pages use gentle motion in the style of the ASD Behavior Analysis BD site. Everything stops in **calm mode**.

## Background (back to front)

1. **Paper colour** `#FBFAF8` (`--bg`).
2. **Drifting glows**: three large blurred circles in orange, blue and teal (`.orb` in `layout.tsx`).
3. **Grid**: a faint Phitron-style grid behind the home hero (`.grid-paper`).
4. **Dots**: small dot pattern in inner-page title bands and the footer (`.hero-band::before`, `.footer-bg::before`).

## Motion

| Effect | Where |
| --- | --- |
| Scroll progress bar at the top | `#scroll-bar`, driven by `PointerFX` |
| Hero lines rise one by one | `.rise` with staggered delays |
| Cards fade up when scrolled into view | `Reveal` component |
| Cards light up and tilt under the mouse | `.panel` + `PointerFX` (`data-tilt` sets the angle, `data-tilt="0"` turns it off) |
| Buttons lean towards the cursor | `.btn` / `.magnetic` + `PointerFX` |
| Turning glass cube | `Scene3D` (CSS only) |
| Floating portraits, cards and tiles | `animate-float` |
| Ticker | `Marquee` |
| 3D sphere | `SphereCard` (three.js) |

Pointer effects run only with a mouse, never on touch screens.

## Calm mode

The **Calm mode** button (bottom right) adds `data-calm="true"` to `<html>`. CSS then stops all animations and transitions, `PointerFX` stops tilting, `Reveal` shows content at once, and the 3D sphere pauses on its last frame. The choice is saved in the browser (`ng-calm`). If the visitor has not chosen, calm mode follows the device's "reduce motion" setting.

## Tuning

| To change | Edit |
| --- | --- |
| Glow colours or size | the three `.orb` divs in `src/app/layout.tsx` |
| Glow speed | `.orb { animation: drift 22s … }` in `globals.css` |
| Card tilt angle | `tilt.dataset.tilt = "3.5"` in `pointer-fx.tsx`, or `data-tilt` on an element |
| Cube speed | `cube-spin 24s` in `globals.css` |
| Ticker speed | `marquee 38s` in `globals.css` |
