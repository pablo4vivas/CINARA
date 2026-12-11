"use client";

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

const KIND_BADGE: Record<TitleKind, string> = {
  pelicula: "PELÍCULA",
  serie: "SERIE",
  anime: "ANIME",
};

function BackdropPosterCard({
  posterUrl,
  title,
  kind,
  year,
  genre,
  idx,
}: {
  posterUrl?: string;
  title: string;
  kind: TitleKind;
  year: number;
  genre: string;
  idx: number;
}) {
  const fallbackGradient =
    kind === "anime"
      ? "bg-gradient-to-br from-indigo-950 via-purple-900 to-slate-950"
      : kind === "serie"
        ? "bg-gradient-to-br from-sky-950 via-blue-900 to-slate-950"
        : "bg-gradient-to-br from-fuchsia-950 via-indigo-900 to-slate-950";

  return (
    <div className="relative flex aspect-[2/3] flex-col justify-between overflow-hidden rounded-2xl border border-amber-200/25 bg-[#121328] p-3 shadow-[0_14px_34px_rgba(0,0,0,0.85)]">
      <div className={`absolute inset-0 ${fallbackGradient}`} />
      {posterUrl ? (
        <img
          src={posterUrl}
          alt=""
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : null}
      <div className="relative z-10 flex items-center justify-between gap-1">
        <span className="rounded-full bg-black/65 px-2 py-0.5 font-mono text-[8px] font-bold tracking-wider text-amber-200 uppercase">
          {KIND_BADGE[kind]}
        </span>
        <span className="rounded bg-black/60 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-white/90">
          {year}
        </span>
      </div>
      <div
        key={`meta-${idx}`}
        className="relative z-10 rounded-xl bg-gradient-to-t from-black/90 via-black/65 to-transparent p-2"
      >
        <p className="font-mono text-[8px] tracking-widest text-sky-300 uppercase">{genre}</p>
        <p className="font-editorial mt-0.5 line-clamp-2 text-xs font-bold leading-tight text-white">
          {title}
        </p>
      </div>
    </div>
  );
}

export function CosmicBackdrop() {
  const posters = Array.from({ length: 18 }, (_, i) => MOCK_TITLES[i % MOCK_TITLES.length]!);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#06060f]">
      <div className="cinara-poster-float absolute -inset-12 grid grid-cols-3 gap-4 opacity-90 sm:grid-cols-4 md:grid-cols-6">
        {posters.map((item, idx) => (
          <BackdropPosterCard
            key={`${item.slug}-${idx}`}
            posterUrl={item.posterUrl}
            title={item.title}
            kind={item.kind}
            year={item.year}
            genre={item.genres[0] ?? item.kind}
            idx={idx}
          />
        ))}
      </div>

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_85%_75%_at_50%_30%,rgba(8,9,22,0.32)_0%,rgba(6,6,15,0.52)_65%,rgba(5,5,12,0.78)_100%)]" />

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
