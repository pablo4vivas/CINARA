import type { EditorialCollection, TitleItem } from "@/types/cinara";

export const MOCK_TITLES: TitleItem[] = [
  {
    "id": "ttl-001",
    "slug": "demon-slayer-kimetsu-no-yaiba",
    "title": "Demon Slayer: Kimetsu no Yaiba",
    "originalTitle": "鬼滅の刃",
    "kind": "anime",
    "year": 2025,
    "creatorOrDirector": "Haruo Sotozaki · Ufotable",
    "country": "Japón",
    "languages": [
      "Japonés",
      "Español"
    ],
    "runtimeOrEpisodes": "4 temporadas · Arco Castillo Infinito",
    "seasonsCount": 4,
    "episodesCount": 55,
    "animeFormat": "Serie de TV + Películas",
    "genres": [
      "Anime",
      "Acción sobrenatural",
      "Fantasía oscura"
    ],
    "synopsis": "Tanjiro Kamado y los pilares del Cuerpo de Cazadores de Demonios enfrentan la batalla decisiva contra Muzan Kibutsuji y las Lunas Superiores en el Castillo Infinito.",
    "paletteKey": "animacion_tinta",
    "posterUrl": "https://cdn.myanimelist.net/images/anime/1286/99889l.jpg",
    "communityScore": 9.2,
    "communityVotes": 1840,
    "recommendationPct": 96,
    "criticsScore": 8.9,
    "criticsVotes": 42,
    "provenanceStatus": "confirmado",
    "provenanceNote": "Obra de anime destacada con póster oficial de MyAnimeList/Ufotable.",
    "isNewRelease": true,
    "trendingRank": 1,
    "availability": [
      {
        "country": "Argentina",
        "platform": "Crunchyroll",
        "modality": "Suscripción",
        "updatedAt": "2026-12-11"
      }
    ],
    "castAndCrew": [
      {
        "name": "Haruo Sotozaki",
        "role": "Dirección"
      },
      {
        "name": "Natsuki Hanae",
        "role": "Voz de Tanjiro Kamado"
      }
    ],
    "relations": [
      {
        "slug": "jujutsu-kaisen",
        "title": "Jujutsu Kaisen",
        "relationType": "Colección",
        "kind": "anime"
      }
    ]
  },
  {
    "id": "ttl-002",
    "slug": "bruma-en-la-estacion-norte",
    "title": "From",
    "originalTitle": "FROM",
    "kind": "serie",
    "year": 2025,
    "creatorOrDirector": "John Griffin",
    "country": "Estados Unidos",
    "languages": [
      "Inglés",
      "Español"
    ],
    "runtimeOrEpisodes": "3 temporadas · 30 episodios",
    "seasonsCount": 3,
    "episodesCount": 30,
    "genres": [
      "Terror psicológico",
      "Misterio",
      "Ciencia ficción"
    ],
    "synopsis": "Quienes entran a un enigmático pueblo en el centro de Estados Unidos no pueden salir jamás y deben refugiarse antes del anochecer de las criaturas del bosque.",
    "paletteKey": "misterio_nocturno",
    "posterUrl": "https://static.tvmaze.com/uploads/images/medium_portrait/537/1344903.jpg",
    "communityScore": 8.9,
    "communityVotes": 1420,
    "recommendationPct": 93,
    "criticsScore": 8.4,
    "criticsVotes": 27,
    "provenanceStatus": "confirmado",
    "provenanceNote": "Serie destacada con póster oficial verificado en TVMaze.",
    "isNewRelease": true,
    "trendingRank": 2,
    "availability": [
      {
        "country": "Argentina",
        "platform": "Prime Video / MGM+",
        "modality": "Suscripción",
        "updatedAt": "2026-12-11"
      }
    ],
    "castAndCrew": [
      {
        "name": "Harold Perrineau",
        "role": "Boyd Stevens"
      }
    ],
    "relations": []
  },
  {
    "id": "ttl-003",
    "slug": "jujutsu-kaisen",
    "title": "Jujutsu Kaisen",
    "originalTitle": "呪術廻戦",
    "kind": "anime",
    "year": 2025,
    "creatorOrDirector": "MAPPA",
    "country": "Japón",
    "languages": [
      "Japonés",
      "Español"
    ],
    "runtimeOrEpisodes": "2 temporadas + Película 0",
    "seasonsCount": 2,
    "episodesCount": 47,
    "animeFormat": "Serie de TV",
    "genres": [
      "Anime",
      "Acción oscura",
      "Hechicería"
    ],
    "synopsis": "Yuji Itadori ingresa a la Escuela de Hechicería Metropolitana de Tokio tras absorber el dedo de Ryomen Sukuna.",
    "paletteKey": "ciencia_ficcion_arena",
    "posterUrl": "https://cdn.myanimelist.net/images/anime/1171/109222l.jpg",
    "communityScore": 9,
    "communityVotes": 1690,
    "recommendationPct": 95,
    "criticsScore": 8.7,
    "criticsVotes": 34,
    "provenanceStatus": "confirmado",
    "provenanceNote": "Anime destacado con póster oficial en MyAnimeList.",
    "isNewRelease": true,
    "trendingRank": 3,
    "availability": [
      {
        "country": "Argentina",
        "platform": "Crunchyroll",
        "modality": "Suscripción",
        "updatedAt": "2026-12-11"
      }
    ],
    "castAndCrew": [
      {
        "name": "Junya Enoki",
        "role": "Voz de Yuji Itadori"
      }
    ],
    "relations": []
  }
];

export const MOCK_COLLECTIONS: EditorialCollection[] = [
  {
    id: "col-01",
    slug: "tendencias-y-estrenos-globales",
    title: "Tendencias, estrenos y series que dominan hoy",
    subtitle: "Selección en vivo con pósters oficiales, puntuación comunitaria y disponibilidad.",
    origin: "Oficial CINARA",
    curatorName: "Curaduría CINARA",
    titleSlugs: ["demon-slayer-kimetsu-no-yaiba","bruma-en-la-estacion-norte","jujutsu-kaisen"],
  },
  {
    id: "col-02",
    slug: "maraton-anime-en-emision",
    title: "Anime en emisión y favoritos de temporada",
    subtitle: "Las producciones japonesas más comentadas por la comunidad.",
    origin: "Colaborativa de comunidad",
    curatorName: "Comunidad CINARA",
    titleSlugs: ["demon-slayer-kimetsu-no-yaiba","jujutsu-kaisen"],
  },
  {
    id: "col-03",
    slug: "series-y-cine-imperdible",
    title: "Series y largometrajes recomendados",
    subtitle: "Ciencia ficción, thriller y drama con debate activo sin spoilers.",
    origin: "Oficial CINARA",
    curatorName: "Archivo CINARA",
    titleSlugs: ["bruma-en-la-estacion-norte"],
  },
];

export const EDITORIAL_COLLECTIONS = MOCK_COLLECTIONS;

export function getTitleBySlug(slug: string): TitleItem | undefined {
  return MOCK_TITLES.find((t) => t.slug === slug);
}

export function getCollectionBySlug(slug: string): EditorialCollection | undefined {
  return EDITORIAL_COLLECTIONS.find((c) => c.slug === slug);
}

export function getTitlesBySlugs(slugs: string[]): TitleItem[] {
  return slugs
    .map((slug) => MOCK_TITLES.find((t) => t.slug === slug))
    .filter((item): item is TitleItem => Boolean(item));
}
