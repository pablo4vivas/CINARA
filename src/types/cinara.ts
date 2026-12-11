export type TitleKind = "pelicula" | "serie" | "anime";

export type LibraryStatus =
  | "por_ver"
  | "viendo"
  | "visto"
  | "en_pausa"
  | "abandonado";

export type ProfileRole =
  | "estandar"
  | "cinefilo_destacado"
  | "creador"
  | "critico_verificado"
  | "publicacion_verificada";

export type ReactionKind =
  | "me_gusta"
  | "me_encanta"
  | "me_sorprendio"
  | "no_esperaba"
  | "me_hizo_reir"
  | "me_emociono";

export type ProvenanceStatus =
  | "confirmado"
  | "pendiente_revision"
  | "no_disponible";

export type CoverPaletteKey =
  | "drama_archivo"
  | "misterio_nocturno"
  | "ciencia_ficcion_arena"
  | "animacion_tinta"
  | "comedia_solar";

export interface AvailabilityEntry {
  country: string;
  platform: string;
  modality: "Suscripción" | "Alquiler" | "Compra" | "Gratuita autorizada";
  updatedAt: string;
}

export interface TitleRelation {
  slug: string;
  title: string;
  relationType: "Secuela" | "Precuela" | "Universo compartido" | "Spin-off" | "Colección";
  kind: TitleKind;
}

export interface TitleItem {
  id: string;
  slug: string;
  title: string;
  originalTitle: string;
  kind: TitleKind;
  year: number;
  creatorOrDirector: string;
  country: string;
  languages: string[];
  runtimeOrEpisodes: string;
  seasonsCount?: number;
  episodesCount?: number;
  animeFormat?: string;
  genres: string[];
  synopsis: string;
  paletteKey: CoverPaletteKey;
  posterUrl?: string;
  communityScore: number;
  communityVotes: number;
  recommendationPct: number;
  criticsScore: number | null;
  criticsVotes: number;
  provenanceStatus: ProvenanceStatus;
  provenanceNote: string;
  isNewRelease: boolean;
  trendingRank?: number;
  availability: AvailabilityEntry[];
  castAndCrew: Array<{ name: string; role: string }>;
  relations: TitleRelation[];
}

export interface EditorialCollection {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  origin: "Oficial CINARA" | "Lista de usuario" | "Colaborativa de comunidad";
  curatorName: string;
  titleSlugs: string[];
}

export interface FeedPost {
  id: string;
  authorUsername: string;
  authorName: string;
  authorRole: ProfileRole;
  titleSlug: string;
  titleName: string;
  titleKind: TitleKind;
  postType: "resena" | "opinion" | "debate" | "lista";
  rating?: number;
  recommends?: boolean;
  hasSpoiler: boolean;
  createdAtLabel: string;
  headline: string;
  excerpt: string;
  reactions: Partial<Record<ReactionKind, number>>;
  commentsCount: number;
  communityName?: string;
}

export interface UserLibraryEntry {
  titleSlug: string;
  status: LibraryStatus;
  progressLabel: string;
  userRating?: number;
  recommends?: boolean;
  updatedAt: string;
}

export interface UserProfile {
  username: string;
  displayName: string;
  role: ProfileRole;
  isPrivate: boolean;
  location: string;
  bio: string;
  memberSince: string;
  affinityPct: number;
  favoriteGenres: string[];
  privacySettings: {
    library: "Pública" | "Solo seguidores";
    stats: "Pública" | "Privada";
    activity: "Pública" | "Solo seguidores";
  };
  stats: {
    titlesWatched: number;
    hoursLogged: number;
    reviewsCount: number;
    listsCount: number;
    currentStreakWeeks: number;
    topCreator: string;
  };
  library: UserLibraryEntry[];
}
