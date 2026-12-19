import { BrainCircuit, FlaskConical, Lightbulb, ScanEye, Workflow, type LucideIcon } from "lucide-react";

const icons: Record<string, { icon: LucideIcon; color: string }> = {
  "ai-research": { icon: BrainCircuit, color: "c0" },
  "computer-vision": { icon: ScanEye, color: "c1" },
  "intelligent-automation": { icon: Workflow, color: "c2" },
  "engineering-experiments": { icon: FlaskConical, color: "c3" },
  "innovative-solutions": { icon: Lightbulb, color: "c0" },
};

/** Gradient icon chip for a research area. */
export function ResearchIcon({ id, size = 22 }: { id: string; size?: number }) {
  const { icon: Icon, color } = icons[id] ?? icons["ai-research"];
  return (
    <span className={`icon-chip ${color}`} aria-hidden>
      <Icon size={size} strokeWidth={1.8} />
    </span>
  );
}

/** The bare icon, for the 3D cube. */
export function ResearchGlyph({ id }: { id: string }) {
  const { icon: Icon } = icons[id] ?? icons["ai-research"];
  return <Icon size={34} strokeWidth={1.6} aria-hidden />;
}
