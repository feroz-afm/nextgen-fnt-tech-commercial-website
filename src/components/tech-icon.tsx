import { Bot, BrainCircuit, CodeXml, Globe, Printer, ScanEye, type LucideIcon } from "lucide-react";
import type { Technology } from "@/lib/technologies";

const icons: Record<Technology["id"], LucideIcon> = {
  "ai-ml": BrainCircuit,
  "computer-vision": ScanEye,
  robotics: Bot,
  "3d-printing": Printer,
  software: CodeXml,
  web: Globe,
};

/** Colour pair class (.c0–.c3) for each technology, used by icon chips and accents. */
export const techColor: Record<Technology["id"], string> = {
  "ai-ml": "c0",
  "computer-vision": "c1",
  robotics: "c2",
  "3d-printing": "c3",
  software: "c1",
  web: "c2",
};

/** Gradient icon chip for a technology, lifted in 3D inside tilting cards. */
export function TechIcon({ id, size = 22, className = "" }: { id: Technology["id"]; size?: number; className?: string }) {
  const Icon = icons[id];
  return (
    <span className={`icon-chip ${techColor[id]} ${className}`} aria-hidden>
      <Icon size={size} strokeWidth={1.8} />
    </span>
  );
}

/** The bare icon, for places such as the 3D cube. */
export function TechGlyph({ id, size = 34 }: { id: Technology["id"]; size?: number }) {
  const Icon = icons[id];
  return <Icon size={size} strokeWidth={1.6} aria-hidden />;
}
