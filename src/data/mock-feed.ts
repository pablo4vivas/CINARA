import type { FeedPost } from "@/types/cinara";

export const MOCK_FEED_POSTS: FeedPost[] = [
  {
    id: "pst-001",
    authorUsername: "clara-mendoza",
    authorName: "Clara Mendoza",
    authorRole: "cinefilo_destacado",
    titleSlug: "demon-slayer-kimetsu-no-yaiba",
    titleName: "Demon Slayer: Kimetsu no Yaiba",
    titleKind: "anime",
    postType: "resena",
    rating: 9.2,
    recommends: true,
    hasSpoiler: false,
    createdAtLabel: "Hace 2 horas",
    headline: "El despliegue visual del Castillo Infinito eleva cada choque de respiraciones",
    excerpt:
      "La dirección de Ufotable combina iluminación dramática, cámara dinámica y música envolvente sin perder el pulso emocional de los personajes.",
    reactions: {
      me_encanta: 34,
      me_emociono: 19,
      me_gusta: 48,
    },
    commentsCount: 12,
  },
  {
    id: "pst-002",
    authorUsername: "javier-soria",
    authorName: "Javier Soria",
    authorRole: "critico_verificado",
    titleSlug: "jujutsu-kaisen",
    titleName: "Jujutsu Kaisen",
    titleKind: "anime",
    postType: "resena",
    rating: 9.0,
    recommends: true,
    hasSpoiler: false,
    createdAtLabel: "Hace 5 horas",
    headline: "Coreografías de combate y tensión constante en Shibuya",
    excerpt:
      "Cada enfrentamiento sostiene el ritmo con una puesta en escena contundente y un giro dramático que marca un antes y después en la serie.",
    reactions: {
      me_gusta: 41,
      me_sorprendio: 16,
    },
    commentsCount: 8,
    communityName: "Taller de Animación Nocturna",
  },
  {
    id: "pst-003",
    authorUsername: "lucia-bernal",
    authorName: "Lucía Bernal",
    authorRole: "estandar",
    titleSlug: "from-serie-misterio",
    titleName: "From",
    titleKind: "serie",
    postType: "debate",
    hasSpoiler: true,
    createdAtLabel: "Ayer",
    headline: "Teoría sobre las reglas del pueblo y las señales de radio antes de caer la noche",
    excerpt:
      "Si revisás las pistas de los talismanes y las interferencias en la torre, hay patrones repetidos que conectan a los habitantes con el origen del ciclo.",
    reactions: {
      me_sorprendio: 22,
      no_esperaba: 9,
      me_gusta: 27,
    },
    commentsCount: 19,
    communityName: "Archivo de Misterio y Terror",
  },
  {
    id: "pst-004",
    authorUsername: "revista-fotograma",
    authorName: "Cuaderno Fotograma",
    authorRole: "publicacion_verificada",
    titleSlug: "frieren-mas-alla-del-final-del-viaje",
    titleName: "Frieren: Más allá del final del viaje",
    titleKind: "anime",
    postType: "opinion",
    rating: 9.4,
    recommends: true,
    hasSpoiler: false,
    createdAtLabel: "Hace 2 días",
    headline: "Por qué el paso del tiempo y la memoria hacen única a esta historia",
    excerpt:
      "Lejos del ruido constante, la serie construye emoción genuina en los pequeños gestos, los recuerdos compartidos y el viaje de Frieren, Fern y Stark.",
    reactions: {
      me_emociono: 28,
      me_encanta: 25,
    },
    commentsCount: 6,
  },
];

export function getPostsByTitleSlug(slug: string): FeedPost[] {
  return MOCK_FEED_POSTS.filter((post) => post.titleSlug === slug);
}

export function getPostsByAuthor(username: string): FeedPost[] {
  return MOCK_FEED_POSTS.filter((post) => post.authorUsername === username);
}
