import type { UserProfile } from "@/types/cinara";

export const MOCK_PROFILES: UserProfile[] = [
  {
    username: "clara-mendoza",
    displayName: "Clara Mendoza",
    role: "cinefilo_destacado",
    isPrivate: false,
    location: "Valparaíso / Madrid",
    bio: "Archivista aficionada. Busco cine pausado, series de misterio atmosférico y animación hecha con mimo. Escribo notas largas los domingos.",
    memberSince: "Marzo 2026",
    affinityPct: 89,
    favoriteGenres: ["Drama", "Archivo histórico", "Fantasía artesanal", "Suspenso"],
    privacySettings: {
      library: "Pública",
      stats: "Pública",
      activity: "Pública",
    },
    stats: {
      titlesWatched: 142,
      hoursLogged: 318,
      reviewsCount: 37,
      listsCount: 8,
      currentStreakWeeks: 11,
      topCreator: "Valeria Santamaría",
    },
    library: [
      {
        titleSlug: "las-cartas-del-observatorio",
        status: "visto",
        progressLabel: "Vista completa",
        userRating: 9,
        recommends: true,
        updatedAt: "2026-12-09",
      },
      {
        titleSlug: "kurogane-el-jardin-de-las-linternas",
        status: "viendo",
        progressLabel: "T1 · Ep. 8 de 12",
        updatedAt: "2026-12-08",
      },
      {
        titleSlug: "notas-desde-el-desierto-silencioso",
        status: "por_ver",
        progressLabel: "Guardada para el fin de semana",
        updatedAt: "2026-12-06",
      },
      {
        titleSlug: "bruma-en-la-estacion-norte",
        status: "en_pausa",
        progressLabel: "T2 · Ep. 3 de 8",
        updatedAt: "2026-11-29",
      },
      {
        titleSlug: "tres-inviernos-en-oaxaca",
        status: "visto",
        progressLabel: "Vista completa",
        userRating: 8,
        recommends: true,
        updatedAt: "2026-11-20",
      },
    ],
  },
  {
    username: "javier-soria",
    displayName: "Javier Soria",
    role: "critico_verificado",
    isPrivate: false,
    location: "Ciudad de México",
    bio: "Crítico de cine y animación. Recuerda que mi insignia verifica credenciales profesionales, pero tu criterio en Community Score vale exactamente lo mismo.",
    memberSince: "Febrero 2026",
    affinityPct: 82,
    favoriteGenres: ["Animación", "Drama", "Ciencia ficción íntima"],
    privacySettings: {
      library: "Pública",
      stats: "Privada",
      activity: "Pública",
    },
    stats: {
      titlesWatched: 215,
      hoursLogged: 490,
      reviewsCount: 94,
      listsCount: 14,
      currentStreakWeeks: 18,
      topCreator: "Haruto Nishimura",
    },
    library: [
      {
        titleSlug: "kurogane-el-jardin-de-las-linternas",
        status: "visto",
        progressLabel: "T1 completa (12/12)",
        userRating: 8.5,
        recommends: true,
        updatedAt: "2026-12-09",
      },
      {
        titleSlug: "sora-no-kaze-taller-de-cometas",
        status: "visto",
        progressLabel: "Vista completa",
        userRating: 8.5,
        recommends: true,
        updatedAt: "2026-12-02",
      },
    ],
  },
  {
    username: "lucia-bernal",
    displayName: "Lucía Bernal",
    role: "estandar",
    isPrivate: true,
    location: "Bogotá",
    bio: "Perfil privado de demostración: solo quienes tienen solicitud aprobada ven su biblioteca completa.",
    memberSince: "Mayo 2026",
    affinityPct: 74,
    favoriteGenres: ["Suspenso", "Comedia cálida"],
    privacySettings: {
      library: "Solo seguidores",
      stats: "Privada",
      activity: "Solo seguidores",
    },
    stats: {
      titlesWatched: 64,
      hoursLogged: 129,
      reviewsCount: 11,
      listsCount: 3,
      currentStreakWeeks: 4,
      topCreator: "Mateo Alarcón y Nora Ibáñez",
    },
    library: [
      {
        titleSlug: "bruma-en-la-estacion-norte",
        status: "viendo",
        progressLabel: "T1 · Ep. 6 de 8",
        updatedAt: "2026-12-08",
      },
    ],
  },
];

export function getProfileByUsername(username: string): UserProfile | undefined {
  return MOCK_PROFILES.find((profile) => profile.username === username);
}
