"use client";

import { useState } from "react";

/** Turns points into a smooth SVG path (Catmull-Rom curves). */
function smoothPath(pts: [number, number][]): string {
  if (pts.length < 2) return "";
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0]},${c1[1]} ${c2[0]},${c2[1]} ${p2[0]},${p2[1]}`;
  }
  return d;
}

type Series = { key: string; label: string; values: number[]; unit: "taka" | "orders" };

const fmt = (n: number, unit: Series["unit"]) => (unit === "taka" ? `৳${n.toLocaleString("en-US")}` : `${n} orders`);

/** Area chart with a series toggle and hover readout. */
export function SalesChart({ labels, series }: { labels: string[]; series: Series[] }) {
  const [active, setActive] = useState(0);
  const [hover, setHover] = useState<number | null>(null);
  const s = series[active];
  const W = 640;
  const H = 220;
  const pad = { l: 8, r: 8, t: 16, b: 26 };
  const max = Math.max(1, ...s.values) * 1.15;
  const x = (i: number) => pad.l + (i * (W - pad.l - pad.r)) / Math.max(1, s.values.length - 1);
  const y = (v: number) => pad.t + (1 - v / max) * (H - pad.t - pad.b);
  const pts = s.values.map((v, i) => [x(i), y(v)] as [number, number]);
  const line = smoothPath(pts);
  const area = `${line} L${x(s.values.length - 1)},${H - pad.b} L${x(0)},${H - pad.b} Z`;
  const shown = hover ?? s.values.length - 1;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold">{s.label}</p>
          <p className="text-xs text-mute">
            {labels[shown]} · <span className="text-white">{fmt(s.values[shown] ?? 0, s.unit)}</span>
          </p>
        </div>
        <div className="flex rounded-full border border-white/10 bg-white/5 p-1 text-xs">
          {series.map((it, i) => (
            <button
              key={it.key}
              type="button"
              onClick={() => setActive(i)}
              className={`rounded-full px-3 py-1 transition ${i === active ? "bg-brand text-white" : "text-mute hover:text-white"}`}
            >
              {it.label}
            </button>
          ))}
        </div>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-4 h-56 w-full"
        preserveAspectRatio="none"
        onMouseLeave={() => setHover(null)}
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          const rel = ((e.clientX - r.left) / r.width) * W;
          const i = Math.round(((rel - pad.l) / (W - pad.l - pad.r)) * (s.values.length - 1));
          setHover(Math.max(0, Math.min(s.values.length - 1, i)));
        }}
        role="img"
        aria-label={`${s.label} chart`}
      >
        <defs>
          <linearGradient id="area-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ff4f86" stopOpacity=".45" />
            <stop offset="1" stopColor="#d43fd9" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="area-line" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#d43fd9" />
            <stop offset=".6" stopColor="#ff4f86" />
            <stop offset="1" stopColor="#ffa04d" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75, 1].map((g) => (
          <line key={g} x1={pad.l} x2={W - pad.r} y1={y(max * g)} y2={y(max * g)} stroke="rgb(255 255 255 / .07)" strokeDasharray="4 6" />
        ))}
        <path d={area} fill="url(#area-fill)" />
        <path d={line} fill="none" stroke="url(#area-line)" strokeWidth="3" vectorEffect="non-scaling-stroke" />
        <line x1={x(shown)} x2={x(shown)} y1={pad.t} y2={H - pad.b} stroke="rgb(255 255 255 / .25)" vectorEffect="non-scaling-stroke" />
        <circle cx={x(shown)} cy={y(s.values[shown] ?? 0)} r="5" fill="#fff" stroke="#ff4f86" strokeWidth="3" vectorEffect="non-scaling-stroke" />
        {labels.map((l, i) =>
          i % 2 === 0 ? (
            <text key={l} x={x(i)} y={H - 6} fontSize="11" textAnchor={i === 0 ? "start" : i === labels.length - 1 ? "end" : "middle"} fill="rgb(195 197 232 / .7)">
              {l}
            </text>
          ) : null,
        )}
      </svg>
    </div>
  );
}

/** Small bar sparkline. */
export function Bars({ values }: { values: number[] }) {
  const max = Math.max(1, ...values);
  return (
    <div className="flex h-12 items-end gap-[3px]">
      {values.map((v, i) => (
        <span
          key={i}
          className="w-full rounded-sm bg-gradient-to-t from-[#2a5bff] to-[#5ff0e0]"
          style={{ height: `${Math.max(6, (v / max) * 100)}%`, opacity: 0.45 + (i / values.length) * 0.55 }}
        />
      ))}
    </div>
  );
}

/** Ring progress (0–1). */
export function Donut({ value, label }: { value: number; label: string }) {
  const r = 42;
  const c = 2 * Math.PI * r;
  const pct = Math.round(Math.min(Math.max(value, 0), 1) * 100);
  return (
    <div className="relative h-28 w-28">
      <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
        <circle cx="50" cy="50" r={r} fill="none" stroke="rgb(255 255 255 / .1)" strokeWidth="9" />
        <circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke="url(#donut-grad)"
          strokeWidth="9"
          strokeLinecap="round"
          strokeDasharray={`${(c * pct) / 100} ${c}`}
        />
        <defs>
          <linearGradient id="donut-grad">
            <stop offset="0" stopColor="#d43fd9" />
            <stop offset="1" stopColor="#ffa04d" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">
        <div>
          <strong className="block text-xl">{pct}%</strong>
          <span className="text-[10px] text-mute">{label}</span>
        </div>
      </div>
    </div>
  );
}
