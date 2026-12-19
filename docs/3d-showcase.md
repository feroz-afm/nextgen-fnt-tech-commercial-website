# 3D

The site has two kinds of 3D:

1. **Company pages:** the interactive **innovation sphere** on the home page and a turning **glass cube** on every page.
2. **Earlier shop pages:** the three.js **robot showcase** on product pages and the configurator.

## Innovation sphere (home page)

`src/components/home/innovation-sphere.ts` (engine) and `sphere-card.tsx` (the dark card around it).

- 220 nodes on a sphere, each linked to its nearest neighbours, with signals travelling along the links.
- A wireframe core, three tilted orbit rings with satellites and a field of particles.
- The sphere leans towards the mouse. It pauses off screen, in hidden tabs and in calm mode.
- Devices with little power, or without WebGL, get a CSS sphere instead.
- Colours: `CYAN`, `VIOLET`, `ICE` constants at the top of the engine (now orange, blue and pale teal).

## Glass cube (every page)

`src/components/ui/scene-3d.tsx`: pure CSS (no WebGL), so it costs almost nothing. Its colour follows the page tint, and it carries an icon for each page.

## Robot showcase (shop pages)

The robot scenes use [three.js](https://threejs.org). All code is in `src/components/showcase/`.

| File | Role |
| --- | --- |
| `showcase-data.ts` | Robot names, taglines, specs, colours, add-ons and prices |
| `robot-models.ts` | Builds each robot from three.js shapes, part by part |
| `showcase-engine.ts` | The scene: sky, floor grid, glowing ring, lights, bloom, animation |
| `robot-showcase.tsx` | Robot hero section (not on the company home page any more) |
| `product-viewer.tsx` | Square viewer on product pages |

Where it appears: the configurator (`/configure`, see [configurator.md](configurator.md)) and robot product pages.

## How assembly works

Each part has a final position (`to`) and a start position (`from`) above and outside the robot. The engine moves parts from `from` to `to` one after another (0.32 s apart, 0.75 s each), then switches on the lights and starts the LiDAR spinning.

Engine modes:

| Method | Effect |
| --- | --- |
| `show(kind, colour, extras, "all")` | Fly the current robot apart, assemble the new one |
| `show(kind, colour, extras, "new")` | Swap instantly and fly in only new parts (add-ons) |
| `setColor(hex)` | Change the body colour |
| `rebuild()` | Replay the assembly |

## Using your real 3D models

The sample robots are placeholders built in code. To show a real product:

1. Export the model as **.glb** (from Blender, Fusion 360 or SolidWorks via a converter). Keep it under about 5 MB.
2. Put it in `public/models/`, for example `public/models/nx-1.glb`.
3. In `showcase-engine.ts`, load it with `GLTFLoader` from `three/addons/loaders/GLTFLoader.js` instead of `buildModel`, and add it to the scene.
4. To keep the piece-by-piece animation, name the meshes in your 3D tool (for example `Wheels`, `Battery`) and create one `Part` per mesh with its final position.

## Performance

- three.js loads only in the browser, after the page text is visible.
- Pixel ratio is capped at 2; rendering pauses when the scene is off screen or the tab is hidden.
- Visitors who turn off animations see the robot already assembled.
- If WebGL is not available, a short message is shown instead of the scene.
