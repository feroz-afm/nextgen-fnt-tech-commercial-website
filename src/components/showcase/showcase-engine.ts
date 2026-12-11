import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { buildModel, type BuiltModel, type Part } from "./robot-models";
import type { ModelKind } from "./showcase-data";

export type Progress = { label: string; step: number; total: number; done: boolean };

export type EngineOptions = {
  /** Shift the robot right (wide) or down (tall) to leave room for overlay text. */
  offset?: boolean;
  /** Allow drag-to-rotate. Off for scroll-driven scenes so touch scrolling works. */
  interactive?: boolean;
  /** Move the robot on screen, as fractions of the view (x: + right, y: + up). Overrides `offset`. */
  focus?: { x: number; y: number };
  /** Keep the last frame readable (needed to save stills). */
  preserve?: boolean;
  /** Camera distance multiplier: below 1 moves closer. */
  zoom?: number;
};

const STAGGER = 0.32; // seconds between parts
const DURATION = 0.75; // seconds per part
const EXPLODE = 0.5; // seconds to fly apart when switching

const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const easeIn = (t: number) => t * t * t;

/** Vertical gradient used as the scene background (screen-space). */
function skyTexture(): THREE.Texture {
  const c = document.createElement("canvas");
  c.width = 4;
  c.height = 512;
  const g = c.getContext("2d")!;
  const grad = g.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, "#04051a");
  grad.addColorStop(0.4, "#0f1140");
  grad.addColorStop(0.58, "#2b1554");
  grad.addColorStop(0.66, "#3a1650");
  grad.addColorStop(0.76, "#161241");
  grad.addColorStop(1, "#0a0b22");
  g.fillStyle = grad;
  g.fillRect(0, 0, 4, 512);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** A soft glowing halo texture for under the ring. */
function haloTexture(): THREE.Texture {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  grad.addColorStop(0, "rgba(255,120,60,0.04)");
  grad.addColorStop(0.62, "rgba(255,110,60,0.02)");
  grad.addColorStop(0.72, "rgba(255,130,70,0.35)");
  grad.addColorStop(0.8, "rgba(212,63,217,0.12)");
  grad.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/**
 * Renders the "built piece by piece" robot scene: a dark stage, a glowing ring,
 * and a robot whose parts fly in and lock into place one by one.
 */
export class ShowcaseEngine {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(34, 1, 0.1, 60);
  private controls: OrbitControls;
  private composer: EffectComposer;
  private bloom: UnrealBloomPass;
  private ringMat: THREE.MeshBasicMaterial;
  private dust: THREE.Points;
  private model: BuiltModel | null = null;
  private mode: "assembling" | "done" | "exploding" | "scroll" = "assembling";
  private animParts: Part[] = [];
  private lightsOn = false;
  private explode = 0;
  private explodeTargets: THREE.Vector3[] = [];
  private explodeTween: { from: number; to: number; start: number; dur: number } | null = null;
  private baseDist = 7.3;
  private zoom = 1;
  private opts: Required<EngineOptions>;
  private start = 0;
  private lastStep = -1;
  private pendingNext: (() => void) | null = null;
  private frame = 0;
  private visible = true;
  private last = performance.now() / 1000;
  private now = () => performance.now() / 1000;
  private reduceMotion: boolean;
  private resizeObs: ResizeObserver;
  private interObs: IntersectionObserver;
  private disposables: { dispose: () => void }[] = [];

  constructor(
    private container: HTMLElement,
    private onProgress: (p: Progress) => void = () => {},
    opts: EngineOptions = {},
  ) {
    this.opts = { offset: true, interactive: true, focus: undefined as unknown as { x: number; y: number }, preserve: false, zoom: 1, ...opts };
    this.zoom = this.opts.zoom;
    this.reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const r = (this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance", preserveDrawingBuffer: this.opts.preserve }));
    r.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.toneMappingExposure = 1.05;
    r.shadowMap.enabled = true;
    r.shadowMap.type = THREE.PCFShadowMap;
    r.domElement.style.display = "block";
    container.appendChild(r.domElement);

    // Sky: deep navy at the top, a purple-pink glow at the horizon.
    const sky = skyTexture();
    this.scene.background = sky;
    this.scene.fog = new THREE.Fog(new THREE.Color("#161241"), 7, 17);
    this.disposables.push(sky);

    const pmrem = new THREE.PMREMGenerator(r);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    this.scene.environment = envTex;
    this.scene.environmentIntensity = 0.45;
    this.disposables.push(pmrem, envTex);

    this.camera.position.set(4.4, 2.3, 5.4);
    const controls = (this.controls = new OrbitControls(this.camera, r.domElement));
    controls.target.set(0, 0.55, 0);
    controls.enableDamping = true;
    controls.enablePan = false;
    controls.enableZoom = false; // keep page scrolling smooth
    controls.minPolarAngle = 0.6;
    controls.maxPolarAngle = 1.45;
    controls.autoRotateSpeed = 0.7;
    controls.enabled = this.opts.interactive;
    if (!this.opts.interactive) r.domElement.style.pointerEvents = "none";

    this.scene.add(new THREE.HemisphereLight("#b9baff", "#0d0d18", 0.7));
    const key = new THREE.DirectionalLight("#ffffff", 2.4);
    key.position.set(3, 6, 4);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.left = key.shadow.camera.bottom = -3;
    key.shadow.camera.right = key.shadow.camera.top = 3;
    key.shadow.bias = -0.0005;
    this.scene.add(key);
    const rimPink = new THREE.PointLight("#d43fd9", 14, 12);
    rimPink.position.set(-3.5, 2, -3);
    const rimOrange = new THREE.PointLight("#ff8a3d", 5, 10);
    rimOrange.position.set(3.5, 1.2, -3);
    this.scene.add(rimPink, rimOrange);

    const floorGeo = new THREE.CircleGeometry(30, 64).rotateX(-Math.PI / 2);
    const floorMat = new THREE.MeshStandardMaterial({ color: "#08091c", roughness: 0.62, metalness: 0.35 });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.receiveShadow = true;
    this.scene.add(floor);

    // Glowing grid on the floor, fading into the fog.
    const grid = new THREE.GridHelper(40, 80, 0xff4f86, 0xd43fd9);
    const gridMat = grid.material as THREE.LineBasicMaterial;
    gridMat.transparent = true;
    gridMat.opacity = 0.16;
    gridMat.depthWrite = false;
    grid.position.y = 0.003;
    this.scene.add(grid);
    this.disposables.push(grid.geometry, gridMat);

    const ringGeo = new THREE.TorusGeometry(2.0, 0.028, 16, 180).rotateX(Math.PI / 2);
    this.ringMat = new THREE.MeshBasicMaterial({ toneMapped: false });
    this.ringMat.color.setRGB(3, 1.25, 0.45);
    const ring = new THREE.Mesh(ringGeo, this.ringMat);
    ring.position.y = 0.012;
    this.scene.add(ring);

    const halo = haloTexture();
    const haloGeo = new THREE.PlaneGeometry(5.6, 5.6).rotateX(-Math.PI / 2);
    const haloMat = new THREE.MeshBasicMaterial({ map: halo, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
    const haloMesh = new THREE.Mesh(haloGeo, haloMat);
    haloMesh.position.y = 0.006;
    this.scene.add(haloMesh);

    const count = 140;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 9;
      pos[i * 3 + 1] = Math.random() * 4;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 9;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const dustMat = new THREE.PointsMaterial({ color: "#ff9bc0", size: 0.025, transparent: true, opacity: 0.6, depthWrite: false });
    this.dust = new THREE.Points(dustGeo, dustMat);
    this.scene.add(this.dust);

    this.disposables.push(floorGeo, floorMat, ringGeo, this.ringMat, halo, haloGeo, haloMat, dustGeo, dustMat);

    this.composer = new EffectComposer(r);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.5, 0.35, 1.0);
    this.composer.addPass(this.bloom);
    this.composer.addPass(new OutputPass());

    this.resizeObs = new ResizeObserver(() => this.resize());
    this.resizeObs.observe(container);
    this.interObs = new IntersectionObserver(([e]) => (this.visible = e.isIntersecting));
    this.interObs.observe(container);
    this.resize();
    this.loop();
  }

  /**
   * Shows a robot. "all" flies the current robot apart and assembles the new one;
   * "new" swaps instantly and only flies in parts that were not there before
   * (used when an add-on is picked in the configurator); "none" shows the
   * finished robot straight away with its lights on.
   */
  show(kind: ModelKind, color: string, extras: string[] = [], animate: "all" | "new" | "none" = "all") {
    // Undo any camera lift left over from the exploded view.
    if (this.mode === "scroll") {
      this.controls.target.set(0, 0.55, 0);
      this.resize();
    }
    if (animate === "none") {
      this.model?.dispose();
      if (this.model) this.scene.remove(this.model.group);
      this.pendingNext = null;
      this.model = buildModel(kind, color, extras);
      this.scene.add(this.model.group);
      this.model.lights.forEach((l, i) => (l.emissiveIntensity = [1.4, 1.3, 1.6][i]));
      this.animParts = [];
      this.lightsOn = true;
      this.mode = "done";
      this.start = this.now() - 1;
      this.controls.autoRotate = !this.reduceMotion;
      this.onProgress({ label: "Ready", step: 1, total: 1, done: true });
      return;
    }
    const build = (keep?: Set<string>) => {
      const wasOn = this.lightsOn;
      this.model?.dispose();
      if (this.model) this.scene.remove(this.model.group);
      this.model = buildModel(kind, color, extras);
      this.scene.add(this.model.group);
      if (keep) {
        this.animParts = this.model.parts.filter((p) => !keep.has(p.label));
        if (wasOn) this.model.lights.forEach((l, i) => (l.emissiveIntensity = [1.4, 1.3, 1.6][i]));
        this.assemble(wasOn);
      } else {
        this.animParts = this.model.parts;
        this.assemble();
      }
    };
    if (animate === "new" && this.model) {
      build(new Set(this.model.parts.map((p) => p.label)));
      return;
    }
    if (this.model && !this.reduceMotion) {
      this.pendingNext = build;
      this.mode = "exploding";
      this.start = this.now();
      this.controls.autoRotate = false;
    } else {
      build();
    }
  }

  setColor(hex: string) {
    this.model?.setColor(hex);
  }

  /** Replays the assembly of the current robot. */
  rebuild() {
    if (!this.model) return;
    this.model.lights.forEach((l) => (l.emissiveIntensity = 0));
    this.animParts = this.model.parts;
    this.assemble();
  }

  /**
   * Scroll mode: shows a finished robot and spreads its parts apart by
   * `amount` (0 = assembled, 1 = fully exploded). Call setExplode on scroll.
   */
  showExploded(kind: ModelKind, color: string, extras: string[] = []) {
    this.model?.dispose();
    if (this.model) this.scene.remove(this.model.group);
    this.model = buildModel(kind, color, extras);
    this.scene.add(this.model.group);
    this.model.lights.forEach((l, i) => (l.emissiveIntensity = [1.4, 1.3, 1.6][i]));
    // Exploded layout: one layer per kind of part, stacked upwards in build
    // order; wheels and side parts also move outwards.
    const labels = [...new Set(this.model.parts.map((p) => p.label))];
    this.explodeTargets = this.model.parts.map((p) => {
      const layer = labels.indexOf(p.label);
      const out = new THREE.Vector3(p.to.x, 0, p.to.z * 0.25).multiplyScalar(0.7);
      return p.to.clone().add(out).add(new THREE.Vector3(0, layer * 0.34, 0));
    });
    this.mode = "scroll";
    this.controls.autoRotate = false;
  }

  setExplode(amount: number) {
    this.explodeTween = null;
    this.explode = Math.min(Math.max(amount, 0), 1);
  }

  /** Animates the exploded view to `amount` over `seconds`. */
  explodeTo(amount: number, seconds = 1.6) {
    if (this.reduceMotion) return this.setExplode(amount);
    this.explodeTween = { from: this.explode, to: amount, start: this.now(), dur: seconds };
  }

  /** Places the camera at an angle around the robot (degrees). */
  setView(azimuth: number, elevation: number) {
    const dist = this.camera.position.distanceTo(this.controls.target);
    const az = THREE.MathUtils.degToRad(azimuth);
    const el = THREE.MathUtils.degToRad(elevation);
    this.camera.position.set(
      this.controls.target.x + dist * Math.cos(el) * Math.sin(az),
      this.controls.target.y + dist * Math.sin(el),
      this.controls.target.z + dist * Math.cos(el) * Math.cos(az),
    );
    this.camera.lookAt(this.controls.target);
  }

  /** Moves the camera closer (below 1) or further (above 1) and refits the view. */
  setZoom(zoom: number) {
    this.zoom = zoom;
    this.resize();
  }

  /** Moves the robot on screen (fractions of the view). */
  setFocus(x: number, y: number) {
    this.opts.focus = { x, y };
    this.resize();
  }

  setAutoRotate(on: boolean) {
    this.controls.autoRotate = on && !this.reduceMotion;
  }

  private assemble(keepLights = false) {
    this.mode = "assembling";
    this.lastStep = -1;
    this.start = this.now() + 0.15;
    this.controls.autoRotate = false;
    this.lightsOn = keepLights;
    if (this.reduceMotion) this.start -= 1000;
  }

  private resize() {
    const w = this.container.clientWidth || 1;
    const h = this.container.clientHeight || 1;
    this.renderer.setSize(w, h, false);
    this.renderer.domElement.style.width = "100%";
    this.renderer.domElement.style.height = "100%";
    this.composer.setSize(w, h);
    this.bloom.resolution.set(w, h);
    this.camera.aspect = w / h;
    // On wide screens, shift the stage right so the robot clears the heading.
    // On tall screens, push it down so it sits below the text.
    if (this.opts.focus) this.camera.setViewOffset(w, h, -w * this.opts.focus.x, h * this.opts.focus.y, w, h);
    else if (!this.opts.offset) this.camera.clearViewOffset();
    else if (w / h > 1.25) this.camera.setViewOffset(w, h, -w * 0.09, 0, w, h);
    else if (w / h < 1) this.camera.setViewOffset(w, h, 0, -h * 0.14, w, h);
    else this.camera.clearViewOffset();
    // Step back far enough that the ring (about 4.6 units wide) fits the width.
    const hFov = 2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2)) * (w / h));
    const dist = Math.max(7.3, 2.25 / Math.tan(hFov / 2)) * this.zoom;
    this.baseDist = dist;
    const fog = this.scene.fog as THREE.Fog;
    fog.near = dist - 0.5;
    fog.far = dist + 10;
    const dir = this.camera.position.clone().sub(this.controls.target).normalize();
    this.camera.position.copy(this.controls.target).add(dir.multiplyScalar(dist));
    this.camera.updateProjectionMatrix();
  }

  private update(t: number, dt: number) {
    const m = this.model;
    this.ringMat.color.setRGB(3 + Math.sin(t * 2) * 0.4, 1.25 + Math.sin(t * 2) * 0.15, 0.45);
    const p = this.dust.geometry.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < p.count; i++) {
      let y = p.getY(i) + dt * 0.12;
      if (y > 4) y = 0;
      p.setY(i, y);
    }
    p.needsUpdate = true;
    if (!m) return;

    const elapsed = t - this.start;
    const q = new THREE.Quaternion();
    const identity = new THREE.Quaternion();

    if (this.mode === "exploding") {
      const k = easeIn(Math.min(elapsed / EXPLODE, 1));
      for (const part of m.parts) {
        part.object.position.lerpVectors(part.to, part.from, k);
        q.setFromEuler(part.fromRot);
        part.object.quaternion.slerpQuaternions(identity, q, k);
      }
      if (k >= 1 && this.pendingNext) {
        const next = this.pendingNext;
        this.pendingNext = null;
        next();
      }
      return;
    }

    if (this.mode === "scroll") {
      if (this.explodeTween) {
        const tw = this.explodeTween;
        const k = Math.min((t - tw.start) / tw.dur, 1);
        this.explode = tw.from + (tw.to - tw.from) * (k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2);
        if (k >= 1) this.explodeTween = null;
      }
      const e = easeOut(this.explode);
      m.parts.forEach((part, i) => {
        part.object.position.lerpVectors(part.to, this.explodeTargets[i] ?? part.to, e);
        part.object.quaternion.identity();
      });
      m.group.rotation.y = -0.35 + e * 0.7;
      // Pull the camera back and up as the stack grows.
      const top = this.explodeTargets.reduce((mx, v) => Math.max(mx, v.y), 1);
      this.controls.target.set(0, 0.55 + e * (top - 0.6) * 0.5, 0);
      const dir = this.camera.position.clone().sub(this.controls.target).normalize();
      this.camera.position.copy(this.controls.target).add(dir.multiplyScalar(this.baseDist + e * top * 1.15));
      for (const s of m.spinners) s.object.rotation[s.axis] += dt * s.speed;
      return;
    }

    if (this.mode === "assembling") {
      let step = -1;
      this.animParts.forEach((part, i) => {
        const k = Math.min(Math.max((elapsed - i * STAGGER) / DURATION, 0), 1);
        part.object.visible = k > 0;
        if (k > 0) step = m.parts.indexOf(part);
        const e = easeOut(k);
        part.object.position.lerpVectors(part.from, part.to, e);
        q.setFromEuler(part.fromRot);
        part.object.quaternion.slerpQuaternions(q, identity, e);
      });
      const total = m.parts.length;
      const end = Math.max(0, this.animParts.length - 1) * STAGGER + DURATION;
      if (elapsed >= end) {
        this.mode = "done";
        // Lights that were already on stay on instead of fading in again.
        this.start = this.lightsOn ? t - 1 : t;
        this.lightsOn = true;
        this.controls.autoRotate = !this.reduceMotion;
        this.onProgress({ label: "Ready", step: total, total, done: true });
      } else if (step !== this.lastStep && step >= 0) {
        this.lastStep = step;
        this.onProgress({ label: m.parts[step].label, step: step + 1, total, done: false });
      }
      return;
    }

    // Done: switch the lights on, spin the LiDAR.
    const glow = Math.min((t - this.start) / 0.6, 1);
    const [head, accent, sensor] = m.lights;
    head.emissiveIntensity = glow * 1.4;
    accent.emissiveIntensity = glow * 1.3;
    sensor.emissiveIntensity = glow * 1.6;
    for (const s of m.spinners) s.object.rotation[s.axis] += dt * s.speed;
  }

  private loop = () => {
    this.frame = requestAnimationFrame(this.loop);
    const t = this.now();
    const dt = Math.min(t - this.last, 0.05);
    this.last = t;
    if (!this.visible || document.hidden) return;
    this.update(t, dt);
    this.controls.update();
    this.composer.render();
  };

  dispose() {
    cancelAnimationFrame(this.frame);
    this.resizeObs.disconnect();
    this.interObs.disconnect();
    this.controls.dispose();
    this.model?.dispose();
    this.disposables.forEach((d) => d.dispose());
    this.composer.dispose();
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }
}
