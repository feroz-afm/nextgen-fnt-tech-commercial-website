"use client";

import { useEffect, useRef, useState } from "react";
import type { ShowcaseEngine } from "./showcase-engine";
import { showcaseModels } from "./showcase-data";

/** Square 3D viewer for a product page: the robot assembles, then can be rotated. */
export function ProductViewer({ modelId }: { modelId: string }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<ShowcaseEngine | null>(null);
  const model = showcaseModels.find((m) => m.id === modelId) ?? showcaseModels[0];
  const [ci, setCi] = useState(0);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    import("./showcase-engine")
      .then(({ ShowcaseEngine }) => {
        if (cancelled || !stageRef.current) return;
        try {
          const engine = new ShowcaseEngine(stageRef.current, undefined, { offset: false });
          engine.show(model.kind, model.colors[0].hex);
          engineRef.current = engine;
        } catch {
          setFailed(true);
        }
      })
      .catch(() => setFailed(true));
    return () => {
      cancelled = true;
      engineRef.current?.dispose();
      engineRef.current = null;
    };
  }, [model]);

  return (
    <div className="relative aspect-square overflow-hidden rounded-3xl border border-white/10 bg-[#080b12]">
      <div ref={stageRef} className="absolute inset-0 cursor-grab active:cursor-grabbing" />
      {failed && <div className="absolute inset-0 grid place-items-center text-mute">3D view is not supported in this browser.</div>}
      <span className="pointer-events-none absolute top-4 left-4 rounded-full border border-white/10 bg-black/30 px-3 py-1 text-[11px] text-mute backdrop-blur">
        3D · drag to rotate
      </span>
      <div className="absolute bottom-4 left-4 flex gap-2">
        {model.colors.map((c, i) => (
          <button
            key={c.hex}
            type="button"
            aria-label={`Preview colour ${c.name}`}
            onClick={() => {
              setCi(i);
              engineRef.current?.setColor(c.hex);
            }}
            className={`h-7 w-7 rounded-full border-2 ${i === ci ? "border-white" : "border-white/20"}`}
            style={{ background: c.hex }}
          />
        ))}
      </div>
    </div>
  );
}
