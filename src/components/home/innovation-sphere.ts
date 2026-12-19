import * as THREE from "three";

export type SphereOptions = {
  /** Move the sphere on screen, as fractions of the view (x: + right, y: + up). */
  focus?: { x: number; y: number };
  /** Draw one still frame and stop (reduced motion). */
  still?: boolean;
};

/** Round, soft dot texture used for glowing points. */
function dotTexture(): THREE.Texture {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.25, "rgba(255,255,255,0.85)");
  grad.addColorStop(0.6, "rgba(255,255,255,0.18)");
  grad.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** Evenly spread points on a sphere (Fibonacci lattice). */
function fibonacciSphere(n: number, r: number): THREE.Vector3[] {
  const pts: THREE.Vector3[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const rad = Math.sqrt(1 - y * y);
    const th = golden * i;
    pts.push(new THREE.Vector3(Math.cos(th) * rad * r, y * r, Math.sin(th) * rad * r));
  }
  return pts;
}

// Brand palette on the dark card: warm orange, bright blue and a pale teal.
const CYAN = new THREE.Color("#ff8a3d");
const VIOLET = new THREE.Color("#4f7dff");
const ICE = new THREE.Color("#8ff0e0");

/**
 * The hero's 3D centerpiece: a "digital innovation sphere". A neural network
 * of glowing nodes wraps a wireframe core; signals travel along its links;
 * thin orbit rings and a particle field turn around it. The sphere leans
 * towards the pointer. Transparent canvas, so the page background shows.
 */
export class InnovationSphere {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
  private root = new THREE.Group();
  private shell = new THREE.Group();
  private core: THREE.Mesh;
  private rings: THREE.Group[] = [];
  private field: THREE.Points;
  private pulses: { a: THREE.Vector3; b: THREE.Vector3; t: number; speed: number }[] = [];
  private pulseGeo: THREE.BufferGeometry;
  private edges: [THREE.Vector3, THREE.Vector3][] = [];
  private pointer = { x: 0, y: 0 };
  private tilt = { x: 0, y: 0 };
  private frame = 0;
  private visible = true;
  /** Set by calm mode: keeps the last frame on screen and stops drawing. */
  paused = false;
  private last = performance.now();
  private opts: SphereOptions;
  private disposables: { dispose: () => void }[] = [];
  private resizeObs: ResizeObserver;
  private interObs: IntersectionObserver;

  constructor(private container: HTMLElement, opts: SphereOptions = {}) {
    this.opts = opts;
    const r = (this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" }));
    r.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    r.setClearColor(0x000000, 0);
    r.domElement.style.display = "block";
    container.appendChild(r.domElement);

    this.camera.position.set(0, 0, 9);
    this.scene.add(this.root);
    this.root.add(this.shell);

    const dot = dotTexture();
    this.disposables.push(dot);

    // Neural shell: nodes on a sphere, each linked to its nearest neighbours.
    const R = 2.25;
    const nodes = fibonacciSphere(220, R);
    const nodeGeo = new THREE.BufferGeometry().setFromPoints(nodes);
    const nodeColors = new Float32Array(nodes.length * 3);
    nodes.forEach((p, i) => {
      const c = VIOLET.clone().lerp(CYAN, (p.y / R + 1) / 2);
      nodeColors.set([c.r, c.g, c.b], i * 3);
    });
    nodeGeo.setAttribute("color", new THREE.BufferAttribute(nodeColors, 3));
    const nodeMat = new THREE.PointsMaterial({
      size: 0.11,
      map: dot,
      vertexColors: true,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.shell.add(new THREE.Points(nodeGeo, nodeMat));

    const linePos: number[] = [];
    const lineCol: number[] = [];
    nodes.forEach((p, i) => {
      const near = nodes
        .map((q, j) => ({ j, d: p.distanceToSquared(q) }))
        .filter((o) => o.j > i)
        .sort((a, b) => a.d - b.d)
        .slice(0, 3);
      for (const { j } of near) {
        const q = nodes[j];
        this.edges.push([p, q]);
        linePos.push(p.x, p.y, p.z, q.x, q.y, q.z);
        const c1 = VIOLET.clone().lerp(CYAN, (p.y / R + 1) / 2);
        const c2 = VIOLET.clone().lerp(CYAN, (q.y / R + 1) / 2);
        lineCol.push(c1.r, c1.g, c1.b, c2.r, c2.g, c2.b);
      }
    });
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute("position", new THREE.Float32BufferAttribute(linePos, 3));
    lineGeo.setAttribute("color", new THREE.Float32BufferAttribute(lineCol, 3));
    const lineMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.32,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.shell.add(new THREE.LineSegments(lineGeo, lineMat));

    // Signals travelling along random links.
    const pulseCount = 46;
    this.pulseGeo = new THREE.BufferGeometry();
    this.pulseGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(pulseCount * 3), 3));
    for (let i = 0; i < pulseCount; i++) this.pulses.push(this.newPulse(Math.random()));
    const pulseMat = new THREE.PointsMaterial({
      size: 0.2,
      map: dot,
      color: ICE,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.shell.add(new THREE.Points(this.pulseGeo, pulseMat));

    // Core: a dark faceted body with a glowing wireframe and an inner light.
    const coreGeo = new THREE.IcosahedronGeometry(1.05, 1);
    const coreMat = new THREE.MeshBasicMaterial({ color: "#081b3a", transparent: true, opacity: 0.85 });
    this.core = new THREE.Mesh(coreGeo, coreMat);
    const wire = new THREE.LineSegments(
      new THREE.EdgesGeometry(coreGeo),
      new THREE.LineBasicMaterial({ color: CYAN, transparent: true, opacity: 0.75, blending: THREE.AdditiveBlending }),
    );
    this.core.add(wire);
    const glowMat = new THREE.SpriteMaterial({ map: dot, color: CYAN, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending });
    const glow = new THREE.Sprite(glowMat);
    glow.scale.setScalar(4.2);
    const haloMat = new THREE.SpriteMaterial({ map: dot, color: VIOLET, transparent: true, opacity: 0.35, depthWrite: false, blending: THREE.AdditiveBlending });
    const halo = new THREE.Sprite(haloMat);
    halo.scale.setScalar(8.5);
    this.root.add(halo, glow, this.core);
    this.disposables.push(coreGeo, coreMat, wire.geometry, wire.material as THREE.Material, glowMat, haloMat);

    // Orbit rings with small satellites.
    const ringSpecs = [
      { r: 2.95, tilt: [1.25, 0.2], color: CYAN, speed: 0.18 },
      { r: 3.35, tilt: [1.9, -0.55], color: VIOLET, speed: -0.12 },
      { r: 3.75, tilt: [0.55, 0.9], color: ICE, speed: 0.08 },
    ];
    for (const s of ringSpecs) {
      const g = new THREE.Group();
      g.rotation.set(s.tilt[0], s.tilt[1], 0);
      const curve = new THREE.EllipseCurve(0, 0, s.r, s.r, 0, Math.PI * 2);
      const ringGeo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(160));
      const ringMat = new THREE.LineBasicMaterial({ color: s.color, transparent: true, opacity: 0.28, blending: THREE.AdditiveBlending });
      g.add(new THREE.LineLoop(ringGeo, ringMat));
      const satMat = new THREE.SpriteMaterial({ map: dot, color: s.color, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
      for (let k = 0; k < 2; k++) {
        const sat = new THREE.Sprite(satMat);
        const a = k * Math.PI + Math.random();
        sat.position.set(Math.cos(a) * s.r, Math.sin(a) * s.r, 0);
        sat.scale.setScalar(0.32);
        g.add(sat);
      }
      g.userData.speed = s.speed;
      this.rings.push(g);
      this.root.add(g);
      this.disposables.push(ringGeo, ringMat, satMat);
    }

    // Floating particle field.
    const count = 700;
    const fp = new Float32Array(count * 3);
    const fc = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const v = new THREE.Vector3().randomDirection().multiplyScalar(4.5 + Math.random() * 6);
      fp.set([v.x, v.y, v.z], i * 3);
      const c = Math.random() < 0.6 ? CYAN : VIOLET;
      fc.set([c.r, c.g, c.b], i * 3);
    }
    const fieldGeo = new THREE.BufferGeometry();
    fieldGeo.setAttribute("position", new THREE.BufferAttribute(fp, 3));
    fieldGeo.setAttribute("color", new THREE.BufferAttribute(fc, 3));
    const fieldMat = new THREE.PointsMaterial({
      size: 0.05,
      map: dot,
      vertexColors: true,
      transparent: true,
      opacity: 0.7,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.field = new THREE.Points(fieldGeo, fieldMat);
    this.scene.add(this.field);

    this.disposables.push(nodeGeo, nodeMat, lineGeo, lineMat, this.pulseGeo, pulseMat, fieldGeo, fieldMat);

    this.resizeObs = new ResizeObserver(() => this.resize());
    this.resizeObs.observe(container);
    this.interObs = new IntersectionObserver(([e]) => (this.visible = e.isIntersecting));
    this.interObs.observe(container);
    window.addEventListener("pointermove", this.onPointer, { passive: true });
    this.resize();

    if (opts.still) {
      this.update(0, 1.2);
      this.renderer.render(this.scene, this.camera);
    } else {
      this.loop();
    }
  }

  setFocus(x: number, y: number) {
    this.opts.focus = { x, y };
    this.resize();
  }

  private newPulse(t = 0) {
    const [a, b] = this.edges[(Math.random() * this.edges.length) | 0] ?? [new THREE.Vector3(), new THREE.Vector3()];
    return { a, b, t, speed: 0.5 + Math.random() * 0.9 };
  }

  private onPointer = (e: PointerEvent) => {
    this.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    this.pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
  };

  private resize() {
    const w = this.container.clientWidth || 1;
    const h = this.container.clientHeight || 1;
    this.renderer.setSize(w, h, false);
    this.renderer.domElement.style.width = "100%";
    this.renderer.domElement.style.height = "100%";
    this.camera.aspect = w / h;
    // Fit the sphere (radius ~4 with rings) to the narrower side of the view.
    const vFov = THREE.MathUtils.degToRad(this.camera.fov);
    const fitH = 4.1 / Math.tan(vFov / 2);
    const fitW = 4.1 / (Math.tan(vFov / 2) * (w / h));
    this.camera.position.z = Math.max(fitH, fitW, 8.5);
    const f = this.opts.focus;
    if (f) this.camera.setViewOffset(w, h, -w * f.x, h * f.y, w, h);
    else this.camera.clearViewOffset();
    this.camera.updateProjectionMatrix();
  }

  private update(t: number, dt: number) {
    // Lean towards the pointer, smoothly.
    this.tilt.x += (this.pointer.y * 0.35 - this.tilt.x) * Math.min(1, dt * 3);
    this.tilt.y += (this.pointer.x * 0.5 - this.tilt.y) * Math.min(1, dt * 3);
    this.root.rotation.x = this.tilt.x;
    this.root.rotation.y = this.tilt.y;

    this.shell.rotation.y += dt * 0.12;
    this.core.rotation.x -= dt * 0.15;
    this.core.rotation.y += dt * 0.22;
    const s = 1 + Math.sin(t * 1.6) * 0.03;
    this.core.scale.setScalar(s);
    for (const g of this.rings) g.rotation.z += dt * g.userData.speed;
    this.field.rotation.y -= dt * 0.02;
    this.field.rotation.x += dt * 0.005;

    const pos = this.pulseGeo.attributes.position as THREE.BufferAttribute;
    this.pulses.forEach((p, i) => {
      p.t += dt * p.speed;
      if (p.t >= 1) Object.assign(p, this.newPulse(0));
      const v = new THREE.Vector3().lerpVectors(p.a, p.b, p.t);
      pos.setXYZ(i, v.x, v.y, v.z);
    });
    pos.needsUpdate = true;
  }

  private loop = () => {
    this.frame = requestAnimationFrame(this.loop);
    const now = performance.now();
    const dt = Math.min((now - this.last) / 1000, 0.05);
    this.last = now;
    if (!this.visible || this.paused || document.hidden) return;
    this.update(now / 1000, dt);
    this.renderer.render(this.scene, this.camera);
  };

  dispose() {
    cancelAnimationFrame(this.frame);
    window.removeEventListener("pointermove", this.onPointer);
    this.resizeObs.disconnect();
    this.interObs.disconnect();
    this.disposables.forEach((d) => d.dispose());
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }
}
