import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import type { ModelKind } from "./showcase-data";

/** One piece of a robot: where it ends up, and where it flies in from. */
export type Part = {
  label: string;
  object: THREE.Object3D;
  to: THREE.Vector3;
  from: THREE.Vector3;
  fromRot: THREE.Euler;
};

export type BuiltModel = {
  group: THREE.Group;
  parts: Part[];
  /** Spinning parts (wheels, LiDAR head) animated after assembly. */
  spinners: { object: THREE.Object3D; axis: "x" | "y"; speed: number }[];
  /** Emissive materials that "switch on" when assembly finishes. */
  lights: THREE.MeshStandardMaterial[];
  setColor: (hex: string) => void;
  dispose: () => void;
};

type Mats = ReturnType<typeof makeMaterials>;

function makeMaterials(color: string) {
  return {
    body: new THREE.MeshStandardMaterial({ color, metalness: 0.55, roughness: 0.32 }),
    frame: new THREE.MeshStandardMaterial({ color: "#1b1c24", metalness: 0.8, roughness: 0.35 }),
    metal: new THREE.MeshStandardMaterial({ color: "#9a9db0", metalness: 0.95, roughness: 0.2 }),
    tire: new THREE.MeshStandardMaterial({ color: "#121216", metalness: 0.1, roughness: 0.85 }),
    rim: new THREE.MeshStandardMaterial({ color: "#2c2d38", metalness: 0.9, roughness: 0.25 }),
    pcb: new THREE.MeshStandardMaterial({ color: "#0f5a3a", metalness: 0.3, roughness: 0.55 }),
    chip: new THREE.MeshStandardMaterial({ color: "#0c0c10", metalness: 0.4, roughness: 0.4 }),
    glass: new THREE.MeshStandardMaterial({ color: "#05060a", metalness: 1, roughness: 0.05 }),
    // Light materials start dark and glow once the robot is complete.
    head: new THREE.MeshStandardMaterial({ color: "#ffffff", emissive: "#ffffff", emissiveIntensity: 0 }),
    accent: new THREE.MeshStandardMaterial({ color: "#ff4f86", emissive: "#ff4f86", emissiveIntensity: 0 }),
    sensor: new THREE.MeshStandardMaterial({ color: "#d43fd9", emissive: "#d43fd9", emissiveIntensity: 0 }),
  };
}

function mesh(geo: THREE.BufferGeometry, mat: THREE.Material, x = 0, y = 0, z = 0): THREE.Mesh {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

function wheel(m: Mats, radius: number, width: number): THREE.Group {
  const g = new THREE.Group();
  const tire = mesh(new THREE.CylinderGeometry(radius, radius, width, 40), m.tire);
  const tread = mesh(new THREE.TorusGeometry(radius - 0.01, width * 0.18, 10, 40), m.tire);
  tread.rotation.x = Math.PI / 2;
  const rim = mesh(new THREE.CylinderGeometry(radius * 0.62, radius * 0.62, width + 0.02, 6), m.rim);
  const hub = mesh(new THREE.CylinderGeometry(radius * 0.18, radius * 0.18, width + 0.05, 16), m.accent);
  g.add(tire, tread, rim, hub);
  // Cylinders stand on Y; lay the wheel on its side so it rolls along Z.
  g.rotation.order = "ZYX"; // spin on Y happens before the Z tilt, so wheels roll
  g.rotation.z = Math.PI / 2;
  const holder = new THREE.Group();
  holder.add(g);
  return holder;
}

/** Builds one of the sample robots. The robot faces +Z and sits on y = 0. */
export function buildModel(kind: ModelKind, color: string, extras: string[] = []): BuiltModel {
  const m = makeMaterials(color);
  const group = new THREE.Group();
  const parts: Part[] = [];
  const spinners: BuiltModel["spinners"] = [];

  const add = (label: string, object: THREE.Object3D, to: THREE.Vector3, dir: THREE.Vector3) => {
    object.position.copy(to);
    group.add(object);
    const from = to.clone().add(dir.clone().normalize().multiplyScalar(3.2)).add(new THREE.Vector3(0, 2.2, 0));
    const fromRot = new THREE.Euler((Math.random() - 0.5) * 2, (Math.random() - 0.5) * 3, (Math.random() - 0.5) * 2);
    parts.push({ label, object, to: to.clone(), from, fromRot });
  };

  const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

  if (kind === "rover") {
    const r = 0.34;
    add("Chassis frame", mesh(new RoundedBoxGeometry(1.1, 0.16, 2.0, 3, 0.05), m.frame), v(0, r, 0), v(0, -1, 0));
    const motors = new THREE.Group();
    for (const x of [-0.5, 0.5]) for (const z of [-0.7, 0.7]) motors.add(mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.22, 20).rotateZ(Math.PI / 2), m.metal, x, 0, z));
    add("Drive motors", motors, v(0, r, 0), v(0, 1, 0));
    for (const [x, z] of [[-0.68, 0.7], [0.68, 0.7], [-0.68, -0.7], [0.68, -0.7]] as const) {
      const w = wheel(m, r, 0.26);
      add("Wheels", w, v(x, r, z), v(x, 0, z));
    }
    add("Battery pack", mesh(new RoundedBoxGeometry(0.7, 0.18, 0.9, 2, 0.04), m.chip), v(0, r + 0.17, -0.2), v(-1, 0.5, -1));
    const board = new THREE.Group();
    board.add(mesh(new THREE.BoxGeometry(0.75, 0.03, 0.6), m.pcb));
    board.add(mesh(new THREE.BoxGeometry(0.22, 0.05, 0.22), m.chip, 0.12, 0.03, 0.05));
    board.add(mesh(new THREE.BoxGeometry(0.1, 0.04, 0.16), m.chip, -0.2, 0.03, -0.12));
    add("Controller board", board, v(0, r + 0.28, 0.45), v(1, 0.5, 1));
    add("Body shell", mesh(new RoundedBoxGeometry(1.05, 0.36, 1.75, 4, 0.12), m.body), v(0, r + 0.42, 0), v(0, 1, 0));
    add("Cabin", mesh(new RoundedBoxGeometry(0.8, 0.22, 0.8, 4, 0.08), m.glass), v(0, r + 0.7, -0.2), v(0, 1, -1));
    const front = new THREE.Group();
    front.add(mesh(new THREE.BoxGeometry(0.9, 0.08, 0.04), m.accent, 0, 0, 0));
    for (const x of [-0.36, 0.36]) front.add(mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.04, 24).rotateX(Math.PI / 2), m.head, x, 0.1, 0));
    add("Lights & sensor bar", front, v(0, r + 0.38, 0.89), v(0, 0, 1));
    const lidar = new THREE.Group();
    lidar.add(mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.1, 32), m.frame));
    const lidarHead = new THREE.Group();
    lidarHead.add(mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.12, 32), m.metal, 0, 0.1, 0));
    lidarHead.add(mesh(new THREE.BoxGeometry(0.06, 0.05, 0.02), m.sensor, 0, 0.1, 0.13));
    lidar.add(lidarHead);
    add("LiDAR scanner", lidar, v(0, r + 0.88, 0.25), v(0, 1, 0));
    spinners.push({ object: lidarHead, axis: "y", speed: 3 });
  }

  if (kind === "scout") {
    const r = 0.27;
    add("Chassis frame", mesh(new RoundedBoxGeometry(0.95, 0.14, 2.2, 3, 0.05), m.frame), v(0, r, 0), v(0, -1, 0));
    const rails = new THREE.Group();
    for (const x of [-0.52, 0.52]) rails.add(mesh(new THREE.BoxGeometry(0.06, 0.06, 2.0), m.metal, x, 0, 0));
    add("Suspension rails", rails, v(0, r, 0), v(0, 1, 0));
    for (const z of [0.8, 0, -0.8]) {
      for (const x of [-0.65, 0.65]) {
        const w = wheel(m, r, 0.22);
        add("Wheels", w, v(x, r, z), v(x, 0, z));
      }
    }
    add("Battery pack", mesh(new RoundedBoxGeometry(0.6, 0.16, 1.0, 2, 0.04), m.chip), v(0, r + 0.15, -0.3), v(-1, 0.5, 0));
    add("Body shell", mesh(new RoundedBoxGeometry(0.9, 0.3, 1.9, 4, 0.1), m.body), v(0, r + 0.32, 0), v(0, 1, 0));
    const stripe = mesh(new THREE.BoxGeometry(0.92, 0.04, 1.6), m.accent);
    add("Accent strip", stripe, v(0, r + 0.33, 0), v(1, 0, 0));
    const mast = new THREE.Group();
    mast.add(mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.7, 16), m.metal, 0, 0.35, 0));
    add("Camera mast", mast, v(0, r + 0.47, 0.55), v(0, 1, 1));
    const head = new THREE.Group();
    head.add(mesh(new RoundedBoxGeometry(0.42, 0.2, 0.24, 3, 0.05), m.body));
    for (const x of [-0.1, 0.1]) {
      head.add(mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.06, 24).rotateX(Math.PI / 2), m.glass, x, 0, 0.12));
      head.add(mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.065, 16).rotateX(Math.PI / 2), m.sensor, x, 0, 0.125));
    }
    add("AI camera", head, v(0, r + 1.27, 0.55), v(0, 1, 1));
    const ant = new THREE.Group();
    ant.add(mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.5, 8), m.metal, 0, 0.25, 0));
    ant.add(mesh(new THREE.SphereGeometry(0.035, 16, 16), m.accent, 0, 0.52, 0));
    add("Antenna", ant, v(-0.32, r + 0.47, -0.75), v(-1, 1, -1));
    const lights = new THREE.Group();
    for (const x of [-0.3, 0.3]) lights.add(mesh(new THREE.BoxGeometry(0.18, 0.05, 0.03), m.head, x, 0, 0));
    add("Headlights", lights, v(0, r + 0.34, 0.96), v(0, 0, 1));
  }

  if (kind === "racer") {
    add("Base plate", mesh(new RoundedBoxGeometry(0.9, 0.06, 1.7, 3, 0.03), m.body), v(0, 0.2, 0), v(0, -1, 0));
    const motors = new THREE.Group();
    for (const x of [-0.32, 0.32]) motors.add(mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.28, 20).rotateZ(Math.PI / 2), m.metal, x, 0, 0));
    add("Gear motors", motors, v(0, 0.3, -0.45), v(0, 1, -1));
    for (const x of [-0.6, 0.6]) {
      const w = wheel(m, 0.3, 0.16);
      add("Wheels", w, v(x, 0.3, -0.45), v(x, 0, 0));
    }
    const caster = new THREE.Group();
    caster.add(mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.1, 12), m.metal, 0, 0.05, 0));
    caster.add(mesh(new THREE.SphereGeometry(0.07, 20, 20), m.metal, 0, -0.04, 0));
    add("Ball caster", caster, v(0, 0.08, 0.6), v(0, -1, 1));
    const pcb = new THREE.Group();
    pcb.add(mesh(new THREE.BoxGeometry(0.78, 0.03, 1.0), m.pcb));
    pcb.add(mesh(new THREE.BoxGeometry(0.26, 0.05, 0.26), m.chip, 0, 0.035, 0.05));
    for (let i = 0; i < 6; i++) pcb.add(mesh(new THREE.BoxGeometry(0.05, 0.12, 0.05), m.metal, -0.3 + i * 0.12, 0.07, -0.38));
    pcb.add(mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.12, 16), m.chip, 0.27, 0.07, 0.25));
    add("Controller board", pcb, v(0, 0.33, 0.05), v(1, 1, 0));
    add("Battery", mesh(new RoundedBoxGeometry(0.5, 0.12, 0.3, 2, 0.03), m.chip), v(0, 0.42, -0.45), v(-1, 1, -1));
    const ir = new THREE.Group();
    ir.add(mesh(new THREE.BoxGeometry(0.8, 0.03, 0.14), m.pcb));
    for (let i = 0; i < 5; i++) ir.add(mesh(new THREE.BoxGeometry(0.07, 0.04, 0.05), m.sensor, -0.3 + i * 0.15, -0.03, 0.02));
    add("IR sensor array", ir, v(0, 0.14, 0.92), v(0, 0, 1));
    const spoiler = new THREE.Group();
    spoiler.add(mesh(new THREE.BoxGeometry(0.85, 0.03, 0.18), m.body, 0, 0.18, 0));
    for (const x of [-0.3, 0.3]) spoiler.add(mesh(new THREE.BoxGeometry(0.03, 0.18, 0.08), m.frame, x, 0.09, 0));
    add("Spoiler", spoiler, v(0, 0.23, -0.82), v(0, 1, -1));
    add("Status LED", mesh(new THREE.SphereGeometry(0.04, 16, 16), m.accent), v(0.3, 0.38, 0.45), v(1, 1, 1));
  }

  // Optional add-on parts, placed on each robot's top deck.
  const anchors: Record<ModelKind, Record<"arm" | "battery" | "camera" | "lidar", THREE.Vector3>> = {
    rover: { arm: v(0, 0.94, -0.72), battery: v(0, 0.4, -1.08), camera: v(0, 0.94, 0.66), lidar: v(0, 1.22, 0.25) },
    scout: { arm: v(0.12, 0.74, -0.42), battery: v(0, 0.36, -1.2), camera: v(0, 1.42, 0.55), lidar: v(-0.24, 0.74, 0.02) },
    racer: { arm: v(0, 0.48, -0.45), battery: v(0, 0.36, 0.34), camera: v(0, 0.36, 0.72), lidar: v(0, 0.48, -0.45) },
  };
  const at = anchors[kind];

  if (extras.includes("arm")) {
    const s = kind === "racer" ? 0.7 : 1;
    const armG = new THREE.Group();
    armG.add(mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.08, 28), m.frame, 0, 0.04, 0));
    armG.add(mesh(new THREE.SphereGeometry(0.08, 20, 20), m.accent, 0, 0.12, 0));
    const upper = mesh(new RoundedBoxGeometry(0.08, 0.42, 0.08, 2, 0.03), m.body, 0, 0.32, 0.06);
    upper.rotation.x = 0.3;
    armG.add(upper);
    armG.add(mesh(new THREE.SphereGeometry(0.065, 20, 20), m.accent, 0, 0.52, 0.12));
    const fore = mesh(new RoundedBoxGeometry(0.07, 0.36, 0.07, 2, 0.03), m.body, 0, 0.6, 0.27);
    fore.rotation.x = 1.15;
    armG.add(fore);
    for (const x of [-0.035, 0.035]) armG.add(mesh(new THREE.BoxGeometry(0.02, 0.1, 0.03), m.metal, x, 0.66, 0.45));
    armG.scale.setScalar(s);
    add("Robotic arm", armG, at.arm, v(0, 1, -1));
  }
  if (extras.includes("battery")) {
    const pack = new THREE.Group();
    pack.add(mesh(new RoundedBoxGeometry(kind === "racer" ? 0.4 : 0.62, 0.16, 0.2, 2, 0.04), m.chip));
    pack.add(mesh(new THREE.BoxGeometry(kind === "racer" ? 0.3 : 0.48, 0.03, 0.21), m.accent, 0, 0.05, 0));
    add("Extra battery", pack, at.battery, v(0, 0.3, -1));
  }
  if (extras.includes("camera") && kind !== "scout") {
    const cam = new THREE.Group();
    cam.add(mesh(new RoundedBoxGeometry(0.26, 0.12, 0.14, 2, 0.04), m.frame, 0, 0.06, 0));
    cam.add(mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.04, 20).rotateX(Math.PI / 2), m.glass, 0, 0.06, 0.08));
    cam.add(mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.045, 16).rotateX(Math.PI / 2), m.sensor, 0, 0.06, 0.085));
    add("AI camera", cam, at.camera, v(0, 1, 1));
  }
  if (extras.includes("lidar")) {
    const lid = new THREE.Group();
    lid.add(mesh(new THREE.CylinderGeometry(0.13, 0.15, 0.08, 32), m.frame, 0, 0.04, 0));
    const head = new THREE.Group();
    head.add(mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.1, 32), m.metal, 0, 0.13, 0));
    head.add(mesh(new THREE.BoxGeometry(0.05, 0.04, 0.02), m.sensor, 0, 0.13, 0.11));
    lid.add(head);
    add("LiDAR scanner", lid, at.lidar, v(0, 1, 0));
    spinners.push({ object: head, axis: "y", speed: 3 });
  }

  const lights = [m.head, m.accent, m.sensor];

  return {
    group,
    parts,
    spinners,
    lights,
    setColor: (hex) => m.body.color.set(hex),
    dispose: () => {
      group.traverse((o) => {
        if (o instanceof THREE.Mesh) o.geometry.dispose();
      });
      Object.values(m).forEach((mat) => mat.dispose());
    },
  };
}
