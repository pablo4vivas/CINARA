import { MOCK_TITLES } from "@/data/mock-catalog";
import type { TitleKind } from "@/types/cinara";

const FLARES = [
  { top: "7%", left: "11%", color: "#fde68a", delay: "0s", size: 14 },
  { top: "13%", left: "34%", color: "#c4b5fd", delay: "0.9s", size: 11 },
  { top: "9%", left: "57%", color: "#fcd34d", delay: "1.7s", size: 16 },
  { top: "17%", left: "81%", color: "#fde68a", delay: "0.4s", size: 15 },
  { top: "24%", left: "92%", color: "#c084fc", delay: "2.2s", size: 12 },
  { top: "29%", left: "21%", color: "#fcd34d", delay: "1.3s", size: 13 },
  { top: "36%", left: "46%", color: "#e9d5ff", delay: "2.6s", size: 11 },
  { top: "41%", left: "73%", color: "#fde68a", delay: "0.6s", size: 16 },
  { top: "48%", left: "8%", color: "#fcd34d", delay: "1.9s", size: 15 },
  { top: "54%", left: "62%", color: "#c084fc", delay: "1.1s", size: 13 },
  { top: "61%", left: "88%", color: "#fde68a", delay: "2.4s", size: 14 },
  { top: "67%", left: "16%", color: "#ddd6fe", delay: "0.8s", size: 12 },
  { top: "74%", left: "39%", color: "#fcd34d", delay: "1.5s", size: 16 },
  { top: "79%", left: "77%", color: "#c4b5fd", delay: "2.8s", size: 13 },
  { top: "86%", left: "26%", color: "#fde68a", delay: "0.3s", size: 15 },
  { top: "91%", left: "64%", color: "#fcd34d", delay: "2.0s", size: 12 },
];

const METEORS = [
  { top: "8%", left: "74%", delay: "0.2s", dur: "5.8s", w: "w-32", grad: "from-amber-100 via-amber-300 to-transparent", glow: "rgba(253,230,138,0.95)" },
  { top: "16%", left: "92%", delay: "2.1s", dur: "6.4s", w: "w-28", grad: "from-purple-100 via-purple-400 to-transparent", glow: "rgba(192,132,252,0.95)" },
  { top: "27%", left: "62%", delay: "4.0s", dur: "5.5s", w: "w-24", grad: "from-amber-100 via-sky-300 to-transparent", glow: "rgba(125,211,252,0.9)" },
  { top: "49%", left: "96%", delay: "3.4s", dur: "5.9s", w: "w-28", grad: "from-purple-100 via-amber-300 to-transparent", glow: "rgba(251,191,36,0.9)" },
];

function PosterArtwork({ kind, index }: { kind: TitleKind; index: number }) {
  if (kind === "anime") {
    return (
      <svg viewBox="0 0 200 260" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={`animeBg-${index}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1e1b4b" />
            <stop offset="50%" stopColor="#4c1d95" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
        </defs>
        <rect width="200" height="260" fill={`url(#animeBg-${index})`} />
        <circle cx="142" cy="64" r="34" fill="#fde68a" fillOpacity="0.85" />
        <circle cx="142" cy="64" r="48" fill="#f59e0b" fillOpacity="0.2" />
        <path d="M0 190 Q60 155 120 185 T200 170 L200 260 L0 260 Z" fill="#090d1f" />
        {/* Arco Torii y linternas */}
        <path d="M52 128 H148 M62 138 H138 M74 128 V192 M126 128 V192" stroke="#fb7185" strokeWidth="5" strokeLinecap="round" />
        <circle cx="44" cy="108" r="5" fill="#fcd34d" />
        <circle cx="164" cy="116" r="4" fill="#fde68a" />
        <circle cx="96" cy="92" r="3.5" fill="#fbcfe8" />
      </svg>
    );
  }

  if (kind === "serie") {
    return (
      <svg viewBox="0 0 200 260" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={`serieBg-${index}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0c192c" />
            <stop offset="55%" stopColor="#1e3a5f" />
            <stop offset="100%" stopColor="#090d16" />
          </linearGradient>
        </defs>
        <rect width="200" height="260" fill={`url(#serieBg-${index})`} />
        {/* Horizonte urbano nocturno y neón */}
        <rect x="16" y="96" width="32" height="164" fill="#0f172a" />
        <rect x="54" y="72" width="42" height="188" fill="#111827" />
        <rect x="104" y="88" width="36" height="172" fill="#0b1324" />
        <rect x="146" y="64" width="40" height="196" fill="#131c31" />
        <line x1="54" y1="74" x2="96" y2="74" stroke="#38bdf8" strokeWidth="3" />
        <line x1="146" y1="66" x2="186" y2="66" stroke="#a855f7" strokeWidth="3" />
        <rect x="64" y="92" width="6" height="10" fill="#7dd3fc" fillOpacity="0.7" />
        <rect x="78" y="112" width="6" height="10" fill="#fde68a" fillOpacity="0.75" />
        <rect x="156" y="86" width="7" height="12" fill="#c084fc" fillOpacity="0.75" />
        <rect x="114" y="108" width="6" height="10" fill="#38bdf8" fillOpacity="0.65" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 200 260" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={`filmBg-${index}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#291528" />
          <stop offset="50%" stopColor="#1d2448" />
          <stop offset="100%" stopColor="#090a14" />
        </linearGradient>
      </defs>
      <rect width="200" height="260" fill={`url(#filmBg-${index})`} />
      {/* Haz de proyector cinematográfico y eclipse */}
      <polygon points="32,42 200,12 200,156" fill="#fde68a" fillOpacity="0.16" />
      <circle cx="136" cy="84" r="30" fill="#090a14" stroke="#fbbf24" strokeWidth="2.5" />
      <circle cx="136" cy="84" r="42" fill="none" stroke="#c084fc" strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="5 5" />
      <path d="M0 184 L68 148 L128 176 L200 142 L200 260 L0 260 Z" fill="#070812" />
    </svg>
  );
}

const KIND_BADGE: Record<TitleKind, string> = {
  pelicula: "PELÍCULA",
  serie: "SERIE",
  anime: "ANIME",
};

export function CosmicBackdrop() {
  const posters = Array.from({ length: 18 }, (_, i) => MOCK_TITLES[i % MOCK_TITLES.length]!);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#06060f]">
      {/* Mosaico cinematográfico de películas, series y anime */}
      <div className="cinara-poster-float absolute -inset-12 grid grid-cols-3 gap-4 opacity-85 sm:grid-cols-4 md:grid-cols-6">
        {posters.map((item, idx) => (
          <div
            key={`${item.slug}-${idx}`}
            className="relative flex aspect-[2/3] flex-col justify-between overflow-hidden rounded-2xl border border-amber-200/25 p-3.5 shadow-[0_14px_34px_rgba(0,0,0,0.85)]"
          >
            <PosterArtwork kind={item.kind} index={idx} />
            <div className="relative z-10 flex items-center justify-between">
              <span className="rounded-full bg-black/55 px-2 py-0.5 font-mono text-[8px] font-bold tracking-wider text-amber-200 uppercase backdrop-blur-xs">
                {KIND_BADGE[item.kind]}
              </span>
              <span className="font-mono text-[9px] font-semibold text-white/80">{item.year}</span>
            </div>
            <div className="relative z-10 rounded-xl bg-gradient-to-t from-black/85 via-black/55 to-transparent p-2">
              <p className="font-mono text-[8px] tracking-widest text-sky-300/90 uppercase">
                {item.genres[0]}
              </p>
              <p className="font-editorial mt-0.5 line-clamp-2 text-xs font-bold leading-tight text-white">
                {item.title}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Velo equilibrado para mantener lectura WCAG AA sin ocultar las portadas */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_85%_75%_at_50%_30%,rgba(8,9,22,0.34)_0%,rgba(6,6,15,0.56)_65%,rgba(5,5,12,0.82)_100%)]" />

      <div className="cinara-nebula-pulse absolute -top-36 left-1/2 h-[580px] w-[1060px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.28)_0%,rgba(59,130,246,0.16)_38%,rgba(245,158,11,0.14)_60%,transparent_76%)] blur-3xl" />

      {METEORS.map((m, i) => (
        <span
          key={i}
          style={{ top: m.top, left: m.left, animationDelay: m.delay, animationDuration: m.dur, boxShadow: `0 0 14px ${m.glow}` }}
          className={`cinara-shooting-star absolute h-[2px] ${m.w} rounded-full bg-gradient-to-r ${m.grad}`}
        >
          <span className="absolute top-1/2 left-0 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-white shadow-[0_0_10px_#fff]" />
        </span>
      ))}

      {FLARES.map((f, i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          style={{ top: f.top, left: f.left, width: f.size, height: f.size, animationDelay: f.delay, color: f.color }}
          className="cinara-star-twinkle absolute drop-shadow-[0_0_10px_currentColor]"
          fill="currentColor"
        >
          <path d="M12 1L14.2 9.8L23 12L14.2 14.2L12 23L9.8 14.2L1 12L9.8 9.8L12 1Z" />
        </svg>
      ))}
    </div>
  );
}
