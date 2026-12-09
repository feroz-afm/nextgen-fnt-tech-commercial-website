export type ModelKind = "rover" | "scout" | "racer";

/** Optional extras. Ones with a `part` also appear on the 3D model. */
export type Addon = {
  id: string;
  label: string;
  description: string;
  /** Extra price in taka, added to the product price. */
  price: number;
  part?: "arm" | "battery" | "camera" | "lidar";
};

export type ShowcaseModel = {
  id: string;
  kind: ModelKind;
  name: string;
  tagline: string;
  /** Product slug the "Order" button links to. */
  product: string;
  specs: { value: string; label: string }[];
  colors: { name: string; hex: string }[];
  addons: Addon[];
};

const arm: Addon = { id: "arm", label: "Robotic arm", description: "3-joint arm with gripper for pick-and-place projects", price: 4500, part: "arm" };
const battery: Addon = { id: "battery", label: "Extra battery pack", description: "Rear-mounted pack, roughly doubles run time", price: 1500, part: "battery" };
const caseAddon: Addon = { id: "case", label: "Carry case", description: "Padded hard case for transport and storage", price: 800 };
const training: Addon = { id: "training", label: "2-hour training session", description: "Hands-on setup and programming session with our team", price: 2000 };

// Sample robots modeled in code. Specs and add-on prices are placeholders:
// replace them with real values, or swap a model for your own .glb file later.
export const showcaseModels: ShowcaseModel[] = [
  {
    id: "nx-1",
    kind: "rover",
    name: "NX-1 Rover",
    tagline: "Our robotics starter platform: four-wheel drive, LiDAR and a smart controller.",
    product: "robotics-starter-kit",
    specs: [
      { value: "4WD", label: "Drive" },
      { value: "360°", label: "LiDAR" },
      { value: "ESP32", label: "Controller" },
    ],
    colors: [
      { name: "Midnight", hex: "#2b2d5c" },
      { name: "Magenta", hex: "#c33bd0" },
      { name: "Arctic", hex: "#d9dbe8" },
      { name: "Ember", hex: "#ff8a3d" },
    ],
    addons: [
      arm,
      { id: "camera", label: "AI camera pod", description: "Front camera for object detection and line tracking", price: 3000, part: "camera" },
      battery,
      caseAddon,
      training,
    ],
  },
  {
    id: "vision-scout",
    kind: "scout",
    name: "Vision Scout",
    tagline: "A six-wheel explorer with an AI camera mast for detection and tracking.",
    product: "ai-vision-module",
    specs: [
      { value: "6WD", label: "Drive" },
      { value: "AI", label: "Vision" },
      { value: "HD", label: "Camera" },
    ],
    colors: [
      { name: "Graphite", hex: "#3a3b47" },
      { name: "Arctic", hex: "#d9dbe8" },
      { name: "Magenta", hex: "#c33bd0" },
      { name: "Ember", hex: "#ff8a3d" },
    ],
    addons: [
      arm,
      { id: "lidar", label: "360° LiDAR scanner", description: "Spinning laser scanner for mapping and obstacle avoidance", price: 3500, part: "lidar" },
      battery,
      caseAddon,
      training,
    ],
  },
  {
    id: "line-racer",
    kind: "racer",
    name: "Line Racer",
    tagline: "A fast line-follower with an IR sensor array and an open circuit board.",
    product: "line-follower-car",
    specs: [
      { value: "5×", label: "IR sensors" },
      { value: "PID", label: "Control" },
      { value: "2WD", label: "Drive" },
    ],
    colors: [
      { name: "Ember", hex: "#ff8a3d" },
      { name: "Midnight", hex: "#2b2d5c" },
      { name: "Magenta", hex: "#c33bd0" },
      { name: "Arctic", hex: "#d9dbe8" },
    ],
    addons: [
      { id: "camera", label: "Camera module", description: "Small camera for vision-based line following", price: 2500, part: "camera" },
      { id: "battery", label: "Spare battery", description: "Swap batteries between practice runs", price: 800, part: "battery" },
      { id: "remote", label: "Bluetooth remote", description: "Drive it manually from a phone app", price: 700 },
      { id: "case", label: "Carry case", description: "Padded case for competitions", price: 500 },
      { id: "training", label: "1-hour training session", description: "Tuning and competition tips with our team", price: 1500 },
    ],
  },
];

export function modelForProduct(slug: string): ShowcaseModel | undefined {
  return showcaseModels.find((m) => m.product === slug);
}

/** Price of the chosen add-ons, ignoring unknown ids. */
export function addonsTotal(model: ShowcaseModel, ids: string[]): number {
  return model.addons.filter((a) => ids.includes(a.id)).reduce((sum, a) => sum + a.price, 0);
}
