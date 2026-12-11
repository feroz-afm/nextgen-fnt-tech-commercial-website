import type { ModelKind } from "@/components/showcase/showcase-data";

export type HeroSlide = {
  id: string;
  kicker: string;
  /** Big title, one entry per line. */
  title: string[];
  text: string;
  href: string;
  cta: string;
  /** 3D scene for this slide. */
  scene: {
    kind: ModelKind;
    color: string;
    extras?: string[];
    exploded?: boolean;
    /** Camera angle around the robot, in degrees. */
    azimuth: number;
    elevation: number;
    /** Camera distance: below 1 is closer. */
    zoom: number;
  };
};

/**
 * Home hero slides. Each card is a still render of the slide's 3D scene
 * (public/slides/<id>.jpg and <id>-card.jpg); when a card opens, the live
 * 3D scene takes over. Re-render the stills after changing a scene.
 */
export const heroSlides: HeroSlide[] = [
  {
    id: "nx-1",
    kicker: "Robotics · Starter platform",
    title: ["NX-1", "Rover"],
    text: "Four-wheel drive, LiDAR and an AI camera on a smart controller. The robot schools and makers start with.",
    href: "/configure?model=nx-1",
    cta: "Build yours in 3D",
    scene: { kind: "rover", color: "#c33bd0", extras: ["camera"], azimuth: 38, elevation: 14, zoom: 0.71 },
  },
  {
    id: "vision-scout",
    kicker: "AI · Computer vision",
    title: ["Vision", "Scout"],
    text: "A six-wheel explorer with a stereo AI camera and 360° LiDAR for detection, tracking and mapping.",
    href: "/products/ai-vision-module",
    cta: "See Vision Scout",
    scene: { kind: "scout", color: "#d9dbe8", extras: ["lidar"], azimuth: -36, elevation: 14, zoom: 0.82 },
  },
  {
    id: "robotic-arm",
    kicker: "Automation · Pick & place",
    title: ["Robotic", "Arm"],
    text: "Add a three-joint arm and gripper to move, sort and pick parts: automation you can learn on and build on.",
    href: "/solutions#industry",
    cta: "Automation solutions",
    scene: { kind: "rover", color: "#2b2d5c", extras: ["arm", "battery"], azimuth: 150, elevation: 18, zoom: 0.75 },
  },
  {
    id: "line-racer",
    kicker: "Competitions · Education",
    title: ["Line", "Racer"],
    text: "A fast line-follower with a five-sensor IR array and PID control, ready for its first competition.",
    href: "/products/line-follower-car",
    cta: "See Line Racer",
    scene: { kind: "racer", color: "#ff8a3d", extras: ["camera"], azimuth: 28, elevation: 18, zoom: 0.57 },
  },
  {
    id: "inside",
    kicker: "Engineering · Every part",
    title: ["Inside", "the NX-1"],
    text: "Frame, motors, battery, controller and sensors: learn how every part works in our robotics courses.",
    href: "/academy",
    cta: "Learn robotics",
    scene: { kind: "rover", color: "#c33bd0", extras: ["camera"], exploded: true, azimuth: 32, elevation: 12, zoom: 0.91 },
  },
  {
    id: "research",
    kicker: "Research · Universities",
    title: ["Research", "Platform"],
    text: "Vision Scout with an arm and LiDAR, open to ROS 2 and Python, for theses and lab projects.",
    href: "/solutions#research",
    cta: "Research solutions",
    scene: { kind: "scout", color: "#3a3b47", extras: ["arm", "lidar"], azimuth: -140, elevation: 18, zoom: 0.84 },
  },
];

/** Where the robot sits in the full-screen hero (leaves room for the title and cards). */
export const heroFocus = { x: 0.05, y: 0.15 };
