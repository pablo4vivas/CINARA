import { TITLE_KIND_LABELS } from "@/lib/labels";
import type { CoverPaletteKey, TitleKind } from "@/types/cinara";

interface PaletteTheme {
  bg: string;
  bgSecondary: string;
  ink: string;
  accent: string;
  border: string;
}

const COVER_PALETTES: Record<CoverPaletteKey, PaletteTheme> = {
  drama_archivo: {
    bg: "#3b261c",
    bgSecondary: "#523527",
    ink: "#fbf8f2",
    accent: "#e2bf8e",
    border: "rgba(226, 191, 142, 0.35)",
  },
  misterio_nocturno: {
    bg: "#1f3033",
    bgSecondary: "#2c4347",
    ink: "#f7f4ec",
    accent: "#d1be9f",
    border: "rgba(209, 190, 159, 0.35)",
  },
  ciencia_ficcion_arena: {
    bg: "#563b21",
    bgSecondary: "#6f4e2d",
    ink: "#fbf8f2",
    accent: "#ead7b7",
    border: "rgba(234, 215, 183, 0.38)",
  },
  animacion_tinta: {
    bg: "#20392e",
    bgSecondary: "#2d4f40",
    ink: "#faf7ef",
    accent: "#e5ba8f",
    border: "rgba(229, 186, 143, 0.35)",
  },
  comedia_solar: {
    bg: "#6d331d",
    bgSecondary: "#864126",
    ink: "#fffdf9",
    accent: "#f2dbb6",
    border: "rgba(242, 219, 182, 0.38)",
  },
};

export interface GenerativeCoverProps {
  title: string;
  year: number;
  creatorOrDirector: string;
  kind: TitleKind;
  paletteKey: CoverPaletteKey;
  primaryGenre?: string;
  size?: "sm" | "md" | "lg";
  decorative?: boolean;
}

const SIZE_CLASSES: Record<NonNullable<GenerativeCoverProps["size"]>, string> = {
  sm: "aspect-[3/4] p-3.5",
  md: "aspect-[3/4] p-5",
  lg: "aspect-[3/4] p-6 sm:p-7",
};

const TITLE_SIZE_CLASSES: Record<NonNullable<GenerativeCoverProps["size"]>, string> = {
  sm: "text-base leading-snug",
  md: "text-xl leading-snug",
  lg: "text-2xl sm:text-3xl leading-tight",
};

export function GenerativeCover({
  title,
  year,
  creatorOrDirector,
  kind,
  paletteKey,
  primaryGenre,
  size = "md",
  decorative = false,
}: GenerativeCoverProps) {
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
        background: `linear-gradient(155deg, ${palette.bg} 0%, ${palette.bgSecondary} 100%)`,
        color: palette.ink,
        borderColor: palette.border,
      }}
      className={`relative flex flex-col justify-between overflow-hidden rounded-[var(--cinara-radius-md)] border select-none shadow-[var(--cinara-shadow-card)] ${SIZE_CLASSES[size]}`}
    >
      {/* Motivo geométrico editorial propio de CINARA */}
      <svg
        aria-hidden="true"
        viewBox="0 0 240 320"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
        preserveAspectRatio="none"
      >
        <rect
          x="14"
          y="14"
          width="212"
          height="292"
          rx="6"
          fill="none"
          stroke={palette.accent}
          strokeWidth="1"
        />
        <circle
          cx="188"
          cy="78"
          r="46"
          fill="none"
          stroke={palette.accent}
          strokeWidth="0.9"
          strokeDasharray="3 4"
        />
        <line
          x1="14"
          y1="242"
          x2="226"
          y2="242"
          stroke={palette.accent}
          strokeWidth="0.8"
        />
      </svg>

      <div className="relative z-10 flex items-center justify-between gap-2 text-[11px] font-semibold tracking-[0.14em] uppercase">
        <span style={{ color: palette.accent }}>{kindLabel}</span>
        <span style={{ color: palette.ink }}>{year}</span>
      </div>

      <div className="relative z-10 my-auto py-3">
        {primaryGenre ? (
          <p
            className="mb-2 text-[10px] font-medium tracking-[0.16em] uppercase"
            style={{ color: palette.accent }}
          >
            {primaryGenre}
          </p>
        ) : null}
        <p
          className={`font-editorial font-semibold tracking-tight line-clamp-4 ${TITLE_SIZE_CLASSES[size]}`}
          style={{ color: palette.ink }}
        >
          {title}
        </p>
      </div>

      <div className="relative z-10 border-t pt-2.5" style={{ borderColor: palette.border }}>
        <p className="truncate text-xs font-medium" style={{ color: palette.ink }}>
          {creatorOrDirector}
        </p>
        <p
          className="mt-0.5 text-[10px] tracking-[0.15em] uppercase"
          style={{ color: palette.accent }}
        >
          Archivo CINARA
        </p>
      </div>
    </div>
  );
}
