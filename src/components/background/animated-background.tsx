"use client";

import { useEffect, useRef } from "react";

/**
 * Site-wide animated background, fixed behind every page:
 * drifting aurora glows, a 3D grid floor moving towards the viewer,
 * and a network of glowing nodes (an "AI" constellation) that leans
 * towards the mouse. Pauses when the tab is hidden; static when the
 * visitor prefers reduced motion.
 */
export function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let w = 0;
    let h = 0;
    let frame = 0;
    const mouse = { x: -9999, y: -9999 };

    type Node = { x: number; y: number; vx: number; vy: number; r: number; hue: number };
    let nodes: Node[] = [];

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Fewer nodes on small screens.
      const count = Math.round(Math.min(90, Math.max(36, (w * h) / 22000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 1.6 + 0.6,
        // Brand range: electric cyan (188-198) and violet (245-255).
        hue: Math.random() < 0.65 ? 188 + Math.random() * 10 : 245 + Math.random() * 10,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const linkDist = Math.min(150, w / 8);
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        if (!reduce) {
          // Gentle pull towards the mouse.
          const dx = mouse.x - a.x;
          const dy = mouse.y - a.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 200 * 200) {
            a.vx += dx * 0.00002;
            a.vy += dy * 0.00002;
          }
          a.vx *= 0.995;
          a.vy *= 0.995;
          a.x += a.vx;
          a.y += a.vy;
          if (a.x < -20) a.x = w + 20;
          if (a.x > w + 20) a.x = -20;
          if (a.y < -20) a.y = h + 20;
          if (a.y > h + 20) a.y = -20;
        }
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d = Math.hypot(dx, dy);
          if (d < linkDist) {
            ctx.strokeStyle = `hsla(${a.hue}, 90%, 65%, ${(1 - d / linkDist) * 0.18})`;
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        const near = Math.hypot(mouse.x - a.x, mouse.y - a.y) < 140;
        ctx.fillStyle = `hsla(${a.hue}, 95%, ${near ? 80 : 68}%, ${near ? 1 : 0.75})`;
        ctx.shadowColor = `hsla(${a.hue}, 95%, 60%, 0.9)`;
        ctx.shadowBlur = near ? 14 : 8;
        ctx.beginPath();
        ctx.arc(a.x, a.y, near ? a.r * 1.8 : a.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    };

    const loop = () => {
      frame = requestAnimationFrame(loop);
      if (document.hidden) return;
      draw();
    };

    const onMove = (e: PointerEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const onLeave = () => {
      mouse.x = mouse.y = -9999;
    };

    resize();
    window.addEventListener("resize", resize);
    if (reduce) {
      draw();
    } else {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerleave", onLeave);
      loop();
    }
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#080b12]">
      {/* Aurora glows */}
      <div className="aurora aurora-1" />
      <div className="aurora aurora-2" />
      <div className="aurora aurora-3" />
      <div className="aurora aurora-4" />

      {/* 3D grid floor */}
      <div className="grid-floor-wrap">
        <div className="grid-floor" />
      </div>

      {/* Horizon light line */}
      <div className="absolute inset-x-0 bottom-[34%] h-px bg-gradient-to-r from-transparent via-pink/40 to-transparent blur-[1px]" />

      <canvas ref={canvasRef} className="absolute inset-0" />

      {/* Film grain + edge vignette for depth */}
      <div className="grain absolute inset-0 opacity-[0.05] mix-blend-overlay" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgb(5_5_18/0.75)_100%)]" />
    </div>
  );
}
