"use client";

import { useState } from "react";
import { TITLE_KIND_LABELS } from "@/lib/labels";
import type { CoverPaletteKey, TitleKind } from "@/types/cinara";

interface PaletteTheme {
  bg: string;
  bgSecondary: string;
  glow: string;
  ink: string;
  accent: string;
  border: string;
}

const COVER_PALETTES: Record<CoverPaletteKey, PaletteTheme> = {
  drama_archivo: {
    bg: "#18121e",
    bgSecondary: "#2e1a36",
    glow: "rgba(244, 63, 94, 0.35)",
    ink: "#fafafa",
    accent: "#fda4af",
    border: "rgba(253, 164, 175, 0.25)",
  },
  misterio_nocturno: {
    bg: "#0c1622",
    bgSecondary: "#13293d",
    glow: "rgba(56, 189, 248, 0.35)",
    ink: "#f8fafc",
    accent: "#7dd3fc",
    border: "rgba(125, 211, 252, 0.25)",
  },
  ciencia_ficcion_arena: {
    bg: "#1c140d",
    bgSecondary: "#332211",
    glow: "rgba(37, 99, 235, 0.38)",
    ink: "#fffbeb",
    accent: "#fcd34d",
    border: "rgba(252, 211, 77, 0.28)",
  },
  animacion_tinta: {
    bg: "#0d1f1c",
    bgSecondary: "#13332d",
    glow: "rgba(52, 211, 153, 0.35)",
    ink: "#ecfdf5",
    accent: "#6ee7b7",
    border: "rgba(110, 231, 183, 0.25)",
  },
  comedia_solar: {
    bg: "#211215",
    bgSecondary: "#3d1c22",
    glow: "rgba(251, 146, 60, 0.38)",
    ink: "#fff7ed",
    accent: "#fdba74",
    border: "rgba(253, 186, 116, 0.28)",
  },
};

export interface GenerativeCoverProps {
  title: string;
  year: number;
  creatorOrDirector: string;
  kind: TitleKind;
  paletteKey: CoverPaletteKey;
  primaryGenre?: string;
  posterUrl?: string;
  size?: "sm" | "md" | "lg";
  decorative?: boolean;
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<GenerativeCoverProps["size"]>, string> = {
  sm: "aspect-[3/4] p-3.5",
  md: "aspect-[3/4] p-5",
  lg: "aspect-[3/4] p-6 sm:p-7",
};

const TITLE_SIZE_CLASSES: Record<NonNullable<GenerativeCoverProps["size"]>, string> = {
  sm: "text-base leading-tight",
  md: "text-xl leading-tight",
  lg: "text-2xl sm:text-3xl leading-none",
};

export function GenerativeCover({
  title,
  year,
  creatorOrDirector,
  kind,
  paletteKey,
  primaryGenre,
  posterUrl,
  size = "md",
  decorative = false,
  className = "",
}: GenerativeCoverProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const palette = COVER_PALETTES[paletteKey];
  const kindLabel = TITLE_KIND_LABELS[kind];

  return (
    <div
      role={decorative ? undefined : "img"}
      aria-label={
        decorative
          ? undefined
          : `Portada tipográfica de ${title} (${year}), ${kindLabel} dirigida o creada por ${creatorOrDirector}`
      }
      aria-hidden={decorative ? true : undefined}
      style={{
        background: `linear-gradient(145deg, ${palette.bg} 0%, ${palette.bgSecondary} 100%)`,
        color: palette.ink,
        borderColor: palette.border,
      }}
      className={`relative flex flex-col justify-between overflow-hidden rounded-[var(--cinara-radius-md)] border select-none shadow-[var(--cinara-shadow-card)] transition-transform duration-300 group-hover:scale-[1.03] ${`${SIZE_CLASSES[size]} h-full w-full ${className}`}`}
    >
      {posterUrl && !imgFailed ? (
        <img
          src={posterUrl}
          alt={decorative ? "" : `${title} (${year})`}
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      ) : null}
      {posterUrl && !imgFailed ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/55"
        />
      ) : null}
      {/* Halo de luz cinematográfica */}
      <div
        aria-hidden="true"
        style={{
          background: `radial-gradient(circle at 80% 18%, ${palette.glow}, transparent 68%)`,
        }}
        className="pointer-events-none absolute inset-0"
      />

      {/* Arte geométrico sutil estilo festival */}
      <svg
        aria-hidden="true"
        viewBox="0 0 240 320"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
        preserveAspectRatio="none"
      >
        <circle
          cx="195"
          cy="65"
          r="64"
          fill="none"
          stroke={palette.accent}
          strokeWidth="1"
        />
        <circle
          cx="195"
          cy="65"
          r="92"
          fill="none"
          stroke={palette.accent}
          strokeWidth="0.6"
          strokeDasharray="4 6"
        />
      </svg>

      <div className="relative z-10 flex items-center justify-between gap-2 text-[10px] font-bold tracking-[0.14em] uppercase">
        <span
          className="rounded-full bg-black/35 px-2 py-0.5 backdrop-blur-xs"
          style={{ color: palette.accent }}
        >
          {kindLabel}
        </span>
        <span className="font-mono opacity-85" style={{ color: palette.ink }}>
          {year}
        </span>
      </div>

      <div className="relative z-10 my-auto py-3">
        {primaryGenre ? (
          <p
            className="mb-1.5 text-[10px] font-semibold tracking-[0.18em] uppercase opacity-90"
            style={{ color: palette.accent }}
          >
            {primaryGenre}
          </p>
        ) : null}
        <p
          className={`font-editorial font-bold tracking-tight line-clamp-4 drop-shadow-xs ${TITLE_SIZE_CLASSES[size]}`}
          style={{ color: palette.ink }}
        >
          {title}
        </p>
      </div>

      <div
        className="relative z-10 border-t pt-2"
        style={{ borderColor: palette.border }}
      >
        <p className="truncate text-xs font-medium opacity-95" style={{ color: palette.ink }}>
          {creatorOrDirector}
        </p>
        <p
          className="mt-0.5 text-[9px] font-bold tracking-[0.2em] uppercase opacity-75"
          style={{ color: palette.accent }}
        >
          CINARA
        </p>
      </div>
    </div>
  );
}
