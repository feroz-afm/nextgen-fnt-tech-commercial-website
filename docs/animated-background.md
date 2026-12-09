# Animated background

Every page sits on an animated background: `src/components/background/animated-background.tsx`, with styles at the end of `src/app/globals.css`.

## Layers (back to front)

1. **Base colour**: `#0b0c24`.
2. **Aurora glows**: four large blurred circles (magenta, orange, blue, pink) drifting slowly (`.aurora-1` … `.aurora-4`).
3. **3D grid floor**: a pink/magenta grid tilted in perspective, moving towards the viewer (`.grid-floor`).
4. **Horizon line**: a thin pink glow across the screen.
5. **Node network**: glowing dots joined by lines on a `<canvas>`, drifting and leaning towards the mouse. Fewer dots on small screens.
6. **Grain and vignette**: subtle film grain and darker edges for depth.

## Tuning

| To change | Edit |
| --- | --- |
| Glow colours or size | `.aurora-*` in `globals.css` |
| Grid brightness | the two `linear-gradient` colours in `.grid-floor` |
| Grid speed | `animation: grid-move 4s` (higher = slower) |
| Number of dots | `count` in `resize()` in the component |
| Line length | `linkDist` in `draw()` |
| Dot colours | `hue` values (300–340 magenta, 15–35 orange) |

## Performance and comfort

- The canvas is drawn at most at 1.5× pixel ratio and pauses when the tab is hidden.
- Only `transform` is animated for the glows and `background-position` for the grid, which browsers handle efficiently.
- With reduced motion turned on, the dots are drawn once and nothing moves.
- Text sits on solid blurred panels so it stays readable.

## Admin and 3D scenes

- The admin panel adds its own coloured glow shapes behind the glass panels.
- The 3D scenes draw their own sky (navy to purple at the horizon) and a glowing floor grid, set in `showcase-engine.ts` (`skyTexture()` and the `GridHelper`).
