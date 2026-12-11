// Line-art backdrops used when a project has no photo. Each category gets its
// own gradient and drawing, so the slider still looks finished without images.

type Art = { bg: string; draw: React.ReactNode };

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 2.2, strokeLinecap: "round", strokeLinejoin: "round" } as const;

const arts: Record<string, Art> = {
  robotics: {
    bg: "radial-gradient(circle at 70% 30%, #6a2a8a 0%, #241a5a 40%, #0b0c22 80%)",
    draw: (
      <g {...stroke}>
        <rect x="70" y="250" width="120" height="22" rx="6" />
        <circle cx="130" cy="232" r="18" />
        <path d="M130 214 L170 130" strokeWidth="14" opacity=".35" />
        <path d="M130 214 L170 130" />
        <circle cx="170" cy="130" r="13" />
        <path d="M170 130 L250 105" strokeWidth="12" opacity=".35" />
        <path d="M170 130 L250 105" />
        <circle cx="250" cy="105" r="10" />
        <path d="M250 105 L262 82 M250 105 L276 112 M262 82 L284 86 M276 112 L292 100" />
      </g>
    ),
  },
  vision: {
    bg: "radial-gradient(circle at 30% 40%, #1d4f8a 0%, #1b1d5a 45%, #0b0c22 85%)",
    draw: (
      <g {...stroke}>
        <path d="M60 170 Q170 80 280 170 Q170 260 60 170 Z" />
        <circle cx="170" cy="170" r="42" />
        <circle cx="170" cy="170" r="16" fill="currentColor" opacity=".5" />
        <path d="M40 90 V60 H70 M270 60 H300 V90 M300 250 V280 H270 M70 280 H40 V250" />
        <rect x="205" y="95" width="70" height="50" strokeDasharray="6 6" />
      </g>
    ),
  },
  ai: {
    bg: "radial-gradient(circle at 60% 60%, #8a2a5a 0%, #3a1a5a 45%, #0b0c22 85%)",
    draw: (
      <g {...stroke}>
        {[90, 170, 250].map((y) => <circle key={`a${y}`} cx="70" cy={y} r="12" />)}
        {[120, 220].map((y) => <circle key={`b${y}`} cx="170" cy={y} r="12" />)}
        <circle cx="270" cy="170" r="14" />
        {[90, 170, 250].flatMap((y) => [120, 220].map((y2) => <path key={`${y}-${y2}`} d={`M82 ${y} L158 ${y2}`} opacity=".7" />))}
        <path d="M182 120 L256 168 M182 220 L256 172" />
      </g>
    ),
  },
  car: {
    bg: "radial-gradient(circle at 50% 75%, #8a4a1a 0%, #3a1a4a 45%, #0b0c22 85%)",
    draw: (
      <g {...stroke}>
        <path d="M60 210 H280 V180 L250 140 H120 L90 180 H60 Z" />
        <circle cx="110" cy="215" r="24" />
        <circle cx="230" cy="215" r="24" />
        <path d="M130 145 L115 178 H235 L225 145" opacity=".7" />
        <path d="M20 260 Q170 230 320 260" strokeDasharray="10 8" />
      </g>
    ),
  },
  default: {
    bg: "radial-gradient(circle at 50% 40%, #5a2a8a 0%, #1d1e4b 50%, #0b0c22 85%)",
    draw: (
      <g {...stroke}>
        <rect x="110" y="110" width="120" height="120" rx="12" />
        <rect x="140" y="140" width="60" height="60" rx="6" />
        {[130, 170, 210].flatMap((p) => [
          <path key={`t${p}`} d={`M${p} 110 V80`} />,
          <path key={`b${p}`} d={`M${p} 230 V260`} />,
          <path key={`l${p}`} d={`M110 ${p} H80`} />,
          <path key={`r${p}`} d={`M230 ${p} H260`} />,
        ])}
      </g>
    ),
  },
};

export function artFor(category: string, title = ""): Art {
  const s = `${category} ${title}`.toLowerCase();
  if (s.includes("car") || s.includes("autonomous") || s.includes("line")) return arts.car;
  if (s.includes("vision") || s.includes("track") || s.includes("camera")) return arts.vision;
  if (s.includes("ai") || s.includes("ml") || s.includes("model")) return arts.ai;
  if (s.includes("robot") || s.includes("arm")) return arts.robotics;
  return arts.default;
}

/** 3D render used as the backdrop for each kind of project (see public/slides). */
function renderFor(category: string, title: string): string {
  const t = `${category} ${title}`.toLowerCase();
  if (t.includes("car") || t.includes("autonomous") || t.includes("line") || t.includes("agri")) return "line-racer";
  if (t.includes("vision") || t.includes("track") || t.includes("camera")) return "vision-scout";
  if (t.includes("research") || t.includes("universit")) return "research";
  if (t.includes("ai") || t.includes("ml") || t.includes("model") || t.includes("education")) return "inside";
  if (t.includes("arm") || t.includes("industry") || t.includes("automation")) return "robotic-arm";
  return "nx-1";
}

export function ArtLayer({ category, title, image }: { category: string; title: string; image?: string | null }) {
  const art = artFor(category, title);
  if (image) {
    return <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" />;
  }
  // No photo yet: show a 3D render of our robots, tinted with the category colour.
  return (
    <div className="absolute inset-0" style={{ background: art.bg }}>
      <img src={`/slides/${renderFor(category, title)}.jpg`} alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
      <div className="absolute inset-0 opacity-40 mix-blend-color" style={{ background: art.bg }} />
    </div>
  );
}
