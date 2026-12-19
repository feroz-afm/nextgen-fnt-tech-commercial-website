// Abstract technical illustrations used when a project or research area has
// no real photo. They are clearly illustrations, never presented as project
// photos. Each category has its own drawing on a dark blue gradient.

type Kind = "ai" | "vision" | "robotics" | "software" | "web" | "experimental" | "automation" | "engineering" | "solutions";

const stroke = {
  fill: "none",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

const drawings: Record<Kind, React.ReactNode> = {
  ai: (
    <g {...stroke}>
      {[70, 130, 190, 250].map((y) => <circle key={`a${y}`} cx="70" cy={y} r="9" />)}
      {[100, 160, 220].map((y) => <circle key={`b${y}`} cx="170" cy={y} r="9" />)}
      {[130, 190].map((y) => <circle key={`c${y}`} cx="270" cy={y} r="11" />)}
      {[70, 130, 190, 250].flatMap((y) => [100, 160, 220].map((y2) => <path key={`${y}-${y2}`} d={`M79 ${y} L161 ${y2}`} opacity=".45" />))}
      {[100, 160, 220].flatMap((y) => [130, 190].map((y2) => <path key={`x${y}-${y2}`} d={`M179 ${y} L259 ${y2}`} opacity=".6" />))}
      <circle cx="170" cy="160" r="4" fill="currentColor" className="animate-pulse" />
    </g>
  ),
  vision: (
    <g {...stroke}>
      <path d="M40 160 Q170 60 300 160 Q170 260 40 160 Z" />
      <circle cx="170" cy="160" r="44" />
      <circle cx="170" cy="160" r="16" fill="currentColor" opacity=".5" />
      <path d="M30 70 V40 H60 M280 40 H310 V70 M310 250 V280 H280 M60 280 H30 V250" />
      <rect x="210" y="80" width="70" height="52" strokeDasharray="6 6" className="animate-pulse" />
    </g>
  ),
  robotics: (
    <g {...stroke}>
      <rect x="80" y="250" width="180" height="20" rx="6" />
      <circle cx="140" cy="232" r="18" />
      <path d="M140 214 L185 130" />
      <circle cx="185" cy="130" r="12" />
      <path d="M185 130 L265 108" />
      <circle cx="265" cy="108" r="9" />
      <path d="M265 108 L278 84 M265 108 L290 116" />
      <path d="M40 290 H300" opacity=".35" strokeDasharray="4 8" />
    </g>
  ),
  software: (
    <g {...stroke}>
      <rect x="40" y="60" width="260" height="200" rx="16" />
      <path d="M40 96 H300" />
      <circle cx="62" cy="78" r="4" />
      <circle cx="78" cy="78" r="4" />
      <path d="M100 140 L72 168 L100 196 M240 140 L268 168 L240 196 M186 128 L154 210" />
    </g>
  ),
  web: (
    <g {...stroke}>
      <circle cx="170" cy="160" r="110" />
      <path d="M60 160 H280 M170 50 C210 90 225 125 225 160 C225 195 210 230 170 270 C130 230 115 195 115 160 C115 125 130 90 170 50 Z" />
      <path d="M78 105 H262 M78 215 H262" opacity=".5" />
    </g>
  ),
  experimental: (
    <g {...stroke}>
      <path d="M135 50 H205 M150 50 V130 L80 250 Q72 268 92 270 H248 Q268 268 260 250 L190 130 V50" />
      <path d="M104 210 H236" opacity=".6" />
      <circle cx="140" cy="235" r="7" />
      <circle cx="190" cy="222" r="5" />
      <circle cx="170" cy="245" r="4" />
    </g>
  ),
  automation: (
    <g {...stroke}>
      <circle cx="130" cy="150" r="56" />
      <circle cx="130" cy="150" r="20" />
      <circle cx="228" cy="210" r="38" />
      <circle cx="228" cy="210" r="13" />
      <path d="M40 285 H300" strokeDasharray="10 10" />
    </g>
  ),
  engineering: (
    <g {...stroke}>
      <path d="m170 40 110 64v128l-110 64-110-64V104Z" />
      <path d="m60 104 110 64 110-64M170 168v128" />
      <path d="M115 136v64l55 32" strokeDasharray="4 6" />
    </g>
  ),
  solutions: (
    <g {...stroke}>
      <path d="M170 60a70 70 0 0 1 40 128v30h-80v-30A70 70 0 0 1 170 60Z" />
      <path d="M140 240h60M148 262h44" />
      <path d="M170 20v16M90 50l12 12M250 50l-12 12M60 130h16M264 130h16" opacity=".6" />
    </g>
  ),
};

export function kindFor(category: string, title = ""): Kind {
  const t = `${category} ${title}`.toLowerCase();
  if (t.includes("vision") || t.includes("camera")) return "vision";
  if (t.includes("automation")) return "automation";
  if (t.includes("robot")) return "robotics";
  if (t.includes("web")) return "web";
  if (t.includes("software")) return "software";
  if (t.includes("experiment")) return "experimental";
  if (t.includes("engineering")) return "engineering";
  if (t.includes("solution") || t.includes("innovative")) return "solutions";
  return "ai";
}

/**
 * Fills its parent with a photo, or with the category illustration when there is none.
 * `tone="light"` (default) suits the light company pages; `tone="dark"` the earlier dark pages.
 */
export function ArtLayer({
  category,
  title,
  image,
  tone = "light",
}: {
  category: string;
  title: string;
  image?: string | null;
  tone?: "light" | "dark";
}) {
  if (image) {
    return <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />;
  }
  const dark = tone === "dark";
  const gid = dark ? "art-grad-dark" : "art-grad-light";
  return (
    <div
      className={`absolute inset-0 ${
        dark
          ? "bg-[radial-gradient(circle_at_70%_20%,#1b2a5a_0%,#101827_45%,#080b12_100%)]"
          : "bg-[radial-gradient(circle_at_75%_15%,#ffe3cf_0%,#fff7f1_40%,#eef3ff_100%)]"
      }`}
      aria-hidden="true"
    >
      <div
        className={`absolute inset-0 [background-size:28px_28px] [mask-image:radial-gradient(ellipse_at_center,#000_30%,transparent_75%)] ${
          dark
            ? "bg-[linear-gradient(rgb(0_200_255/0.07)_1px,transparent_1px),linear-gradient(90deg,rgb(0_200_255/0.07)_1px,transparent_1px)]"
            : "bg-[linear-gradient(rgb(59_108_230/0.09)_1px,transparent_1px),linear-gradient(90deg,rgb(59_108_230/0.09)_1px,transparent_1px)]"
        }`}
      />
      <div
        className={`absolute top-1/2 left-1/2 h-2/3 w-2/3 -translate-x-1/2 -translate-y-1/2 rounded-full blur-xl ${
          dark ? "bg-[radial-gradient(circle,rgb(0_200_255/0.18),transparent_65%)]" : "bg-[radial-gradient(circle,rgb(240_100_14/0.14),transparent_65%)]"
        }`}
      />
      <svg
        viewBox="0 0 340 320"
        className={`absolute inset-0 m-auto h-[78%] w-[78%] ${dark ? "text-[#00c8ff]" : "text-[#3b6ce6]"} ${dark ? "drop-shadow-[0_0_14px_rgb(0_200_255/0.35)]" : "drop-shadow-[0_8px_14px_rgb(240_100_14/0.25)]"}`}
      >
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={dark ? "#8b7bff" : "#f0640e"} />
            <stop offset="1" stopColor={dark ? "#00c8ff" : "#3b6ce6"} />
          </linearGradient>
        </defs>
        <g stroke={`url(#${gid})`}>{drawings[kindFor(category, title)]}</g>
      </svg>
    </div>
  );
}
