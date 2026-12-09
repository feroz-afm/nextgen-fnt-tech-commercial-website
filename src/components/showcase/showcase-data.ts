export type ModelKind = "rover" | "scout" | "racer";

export type ShowcaseModel = {
  id: string;
  kind: ModelKind;
  name: string;
  tagline: string;
  /** Product slug the "Order" button links to. */
  product: string;
  specs: { value: string; label: string }[];
  colors: { name: string; hex: string }[];
};

// Sample robots modeled in code. Specs are placeholders: replace them with the
// real values, or swap a model for your own .glb file later.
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
  },
];
