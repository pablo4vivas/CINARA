import type { FeedPost } from "@/types/cinara";

export const MOCK_FEED_POSTS: FeedPost[] = [
  {
    id: "pst-001",
    authorUsername: "clara-mendoza",
    authorName: "Clara Mendoza",
    authorRole: "cinefilo_destacado",
    titleSlug: "las-cartas-del-observatorio",
    titleName: "Las cartas del observatorio",
    titleKind: "pelicula",
    postType: "resena",
    rating: 9,
    recommends: true,
    hasSpoiler: false,
    createdAtLabel: "Hace 2 horas",
    headline: "El silencio entre cada carta pesa más que cualquier diálogo expositivo",
    excerpt:
      "Valeria Santamaría confía en la lectura en voz baja, los planos fijos del cielo austral y la textura del papel envejecido. Se siente cercana desde el primer minuto.",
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
    titleSlug: "kurogane-el-jardin-de-las-linternas",
    titleName: "Kurogane: el jardín de las linternas",
    titleKind: "anime",
    postType: "resena",
    rating: 8.5,
    recommends: true,
    hasSpoiler: false,
    createdAtLabel: "Hace 5 horas",
    headline: "Animación de pulso artesanal que escucha antes de hablar",
    excerpt:
      "Cada episodio dedica espacio real al sonido del metal templado y la lluvia. Una obra ideal para ver sin prisa un capítulo por noche.",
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
    titleSlug: "bruma-en-la-estacion-norte",
    titleName: "Bruma en la estación norte",
    titleKind: "serie",
    postType: "debate",
    hasSpoiler: true,
    createdAtLabel: "Ayer",
    headline: "Teoría sobre las cintas de audio del andén 4 en el cierre de la temporada 1",
    excerpt:
      "Si prestas atención a la frecuencia de fondo en el episodio 6, el ruido de fondo no corresponde a un tren entrando sino a la grabación previa de Carmen.",
    reactions: {
      me_sorprendio: 22,
      no_esperaba: 9,
      me_gusta: 27,
    },
    commentsCount: 19,
    communityName: "Archivo Ferroviario y Misterio",
  },
  {
    id: "pst-004",
    authorUsername: "revista-fotograma",
    authorName: "Cuaderno Fotograma",
    authorRole: "publicacion_verificada",
    titleSlug: "tres-inviernos-en-oaxaca",
    titleName: "Tres inviernos en Oaxaca",
    titleKind: "pelicula",
    postType: "opinion",
    rating: 8,
    recommends: true,
    hasSpoiler: false,
    createdAtLabel: "Hace 2 días",
    headline: "Por qué las comedias sobre oficios familiares siguen conectando tanto",
    excerpt:
      "Sin recurrir a grandes giros dramáticos, la película encuentra calidez en las mesas largas, los ensayos desafinados y la memoria de barrio.",
    reactions: {
      me_hizo_reir: 18,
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
