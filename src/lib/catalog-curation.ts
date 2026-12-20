import type { TitleItem } from "@/types/cinara";

export interface CuratedShelf {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  items: TitleItem[];
}

export function buildCuratedShelves(titles: TitleItem[]): CuratedShelf[] {
  const recentAndUpcoming = titles
    .filter((t) => t.year >= 2024)
    .sort((a, b) => b.year - a.year || b.communityScore - a.communityScore)
    .slice(0, 8);

  const modernClassics = titles
    .filter((t) => t.kind === "pelicula" && t.year >= 2000 && t.year <= 2023)
    .sort((a, b) => b.communityScore - a.communityScore || a.year - b.year)
    .slice(0, 8);

  const iconicSeries = titles
    .filter((t) => t.kind === "serie")
    .sort((a, b) => b.communityScore - a.communityScore || a.year - b.year)
    .slice(0, 8);

  const animeSelection = titles
    .filter((t) => t.kind === "anime")
    .sort((a, b) => b.communityScore - a.communityScore);

  return [
    {
      id: "estrenos-y-horizonte",
      eyebrow: "Actualidad",
      title: "Estrenos recientes y horizonte 2026",
      description: "Lanzamientos de 2024–2026 y anticipos en verificación de fecha y taquilla.",
      items: recentAndUpcoming,
    },
    {
      id: "clasicos-siglo-xxi",
      eyebrow: "Archivo curado",
      title: "Grandes películas del siglo XXI",
      description: "Obras fundamentales entre 2000 y 2023 ordenadas por valoración de la comunidad.",
      items: modernClassics,
    },
    {
      id: "series-emblematicas",
      eyebrow: "Televisión y streaming",
      title: "Series emblemáticas",
      description: "Producciones que marcaron época, desde drama criminal hasta ciencia ficción.",
      items: iconicSeries,
    },
    {
      id: "seleccion-anime",
      eyebrow: "Animación japonesa",
      title: "Destacados de anime",
      description: "Películas y series esenciales de animación japonesa dentro del catálogo.",
      items: animeSelection,
    },
  ].filter((shelf) => shelf.items.length > 0);
}
