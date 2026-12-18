import type { Technology } from "@/lib/technologies";

// Line icons drawn in a light isometric style, filled with the brand gradient.
const paths: Record<Technology["id"], React.ReactNode> = {
  "ai-ml": (
    <>
      <circle cx="12" cy="12" r="3.2" />
      <circle cx="4" cy="6" r="1.6" />
      <circle cx="20" cy="6" r="1.6" />
      <circle cx="4" cy="18" r="1.6" />
      <circle cx="20" cy="18" r="1.6" />
      <circle cx="12" cy="2.6" r="1.3" />
      <path d="M5.4 6.8 9.3 10.4M18.6 6.8l-3.9 3.6M5.4 17.2l3.9-3.6M18.6 17.2l-3.9-3.6M12 3.9v4.9" />
    </>
  ),
  "computer-vision": (
    <>
      <path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3.4" />
      <path d="M2.5 3.5h3M2.5 3.5v3M21.5 3.5h-3M21.5 3.5v3M2.5 20.5h3M2.5 20.5v-3M21.5 20.5h-3M21.5 20.5v-3" />
    </>
  ),
  robotics: (
    <>
      <rect x="5" y="7" width="14" height="10" rx="3" />
      <path d="M12 7V3.5M10 3.5h4M8.5 12h.01M15.5 12h.01M3 11v3M21 11v3M9 17v3.5M15 17v3.5" />
    </>
  ),
  "3d-printing": (
    <>
      <path d="m12 2.8 8 4.6v9.2l-8 4.6-8-4.6V7.4Z" />
      <path d="m4 7.4 8 4.6 8-4.6M12 12v9.2" />
      <path d="M8 9.7v4.6l4 2.3" strokeDasharray="1.5 1.8" />
    </>
  ),
  software: (
    <>
      <rect x="2.5" y="4" width="19" height="16" rx="2.5" />
      <path d="M2.5 8h19M8.5 12.5 6 15l2.5 2.5M15.5 12.5 18 15l-2.5 2.5M13 11.5l-2 7" />
    </>
  ),
  web: (
    <>
      <circle cx="12" cy="12" r="9.2" />
      <path d="M2.8 12h18.4M12 2.8c2.6 2.6 3.8 5.7 3.8 9.2s-1.2 6.6-3.8 9.2c-2.6-2.6-3.8-5.7-3.8-9.2s1.2-6.6 3.8-9.2Z" />
    </>
  ),
};

/** Technology icon with a soft glow tile behind it. */
export function TechIcon({ id, size = 56 }: { id: Technology["id"]; size?: number }) {
  const gid = `tg-${id}`;
  return (
    <span
      className="relative grid place-items-center rounded-2xl border border-white/10 bg-gradient-to-br from-[#6957ff]/25 via-[#101827] to-[#00c8ff]/20 shadow-[inset_0_1px_0_rgb(255_255_255/0.08),0_12px_30px_rgb(0_200_255/0.12)]"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 24 24" width={size * 0.5} height={size * 0.5} fill="none" stroke={`url(#${gid})`} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#8b7bff" />
            <stop offset="1" stopColor="#00c8ff" />
          </linearGradient>
        </defs>
        {paths[id]}
      </svg>
    </span>
  );
}
