import type {
  LibraryStatus,
  ProfileRole,
  ProvenanceStatus,
  ReactionKind,
  TitleKind,
} from "@/types/cinara";

export const TITLE_KIND_LABELS: Record<TitleKind, string> = {
  pelicula: "Película",
  serie: "Serie",
  anime: "Anime",
};

export const LIBRARY_STATUS_META: Record<
  LibraryStatus,
  { label: string; toneClass: string }
> = {
  por_ver: {
    label: "Por ver",
    toneClass: "bg-[var(--cinara-bg-subtle)] text-[var(--cinara-ink-primary)] border-[var(--cinara-border-default)]",
  },
  viendo: {
    label: "Viendo",
    toneClass: "bg-[var(--cinara-status-info-bg)] text-[var(--cinara-status-info)] border-[var(--cinara-status-info)]/30",
  },
  visto: {
    label: "Visto",
    toneClass: "bg-[var(--cinara-status-success-bg)] text-[var(--cinara-status-success)] border-[var(--cinara-status-success)]/30",
  },
  en_pausa: {
    label: "En pausa",
    toneClass: "bg-[var(--cinara-status-warning-bg)] text-[var(--cinara-status-warning)] border-[var(--cinara-status-warning)]/30",
  },
  abandonado: {
    label: "Abandonado",
    toneClass: "bg-[var(--cinara-status-danger-bg)] text-[var(--cinara-status-danger)] border-[var(--cinara-status-danger)]/30",
  },
};

export const PROFILE_ROLE_LABELS: Record<ProfileRole, string> = {
  estandar: "Miembro",
  cinefilo_destacado: "Cinéfilo destacado",
  creador: "Creador",
  critico_verificado: "Crítico verificado",
  publicacion_verificada: "Publicación verificada",
};

export const PROVENANCE_STATUS_META: Record<
  ProvenanceStatus,
  { label: string; toneClass: string }
> = {
  confirmado: {
    label: "Información confirmada",
    toneClass: "bg-[var(--cinara-status-success-bg)] text-[var(--cinara-status-success)] border-[var(--cinara-status-success)]/30",
  },
  pendiente_revision: {
    label: "Aporte pendiente de revisión",
    toneClass: "bg-[var(--cinara-status-warning-bg)] text-[var(--cinara-status-warning)] border-[var(--cinara-status-warning)]/30",
  },
  no_disponible: {
    label: "Dato no disponible",
    toneClass: "bg-[var(--cinara-bg-subtle)] text-[var(--cinara-ink-secondary)] border-[var(--cinara-border-default)]",
  },
};

export const REACTION_META: Record<ReactionKind, { label: string; emoji: string }> = {
  me_gusta: { label: "Me gusta", emoji: "👍" },
  me_encanta: { label: "Me encanta", emoji: "❤️" },
  me_sorprendio: { label: "Me sorprendió", emoji: "😮" },
  no_esperaba: { label: "No era lo que esperaba", emoji: "🤔" },
  me_hizo_reir: { label: "Me hizo reír", emoji: "😂" },
  me_emociono: { label: "Me emocionó", emoji: "😢" },
};
