import { render, screen, fireEvent } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ExploreCatalogClient } from "./ExploreCatalogClient";
import type { TitleItem } from "@/types/cinara";

const FIXTURE_TITLES = [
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
    "runtimeOrEpisodes": "4 temporadas",
    "genres": [
      "Anime",
      "Acción sobrenatural"
    ],
    "synopsis": "Tanjiro y los pilares enfrentan la batalla decisiva.",
    "paletteKey": "animacion_tinta",
    "communityScore": 9.2,
    "communityVotes": 1840,
    "recommendationPct": 96,
    "criticsScore": 8.9,
    "criticsVotes": 42,
    "provenanceStatus": "confirmado",
    "provenanceNote": "Ficha verificada.",
    "isNewRelease": true,
    "trendingRank": 1,
    "availability": [],
    "castAndCrew": [],
    "relations": []
  },
  {
    "id": "ttl-002",
    "slug": "gladiator",
    "title": "Gladiador",
    "originalTitle": "Gladiator",
    "kind": "pelicula",
    "year": 2000,
    "creatorOrDirector": "Ridley Scott",
    "country": "Reino Unido · Estados Unidos",
    "languages": [
      "Inglés",
      "Español"
    ],
    "runtimeOrEpisodes": "155 min",
    "genres": [
      "Acción",
      "Drama histórico"
    ],
    "synopsis": "Un general romano traicionado lucha en la arena.",
    "paletteKey": "drama_archivo",
    "communityScore": 8.8,
    "communityVotes": 1200,
    "recommendationPct": 94,
    "criticsScore": 8.4,
    "criticsVotes": 35,
    "provenanceStatus": "confirmado",
    "provenanceNote": "Ficha verificada.",
    "isNewRelease": false,
    "trendingRank": 2,
    "availability": [],
    "castAndCrew": [],
    "relations": []
  },
  {
    "id": "ttl-003",
    "slug": "breaking-bad",
    "title": "Breaking Bad",
    "originalTitle": "Breaking Bad",
    "kind": "serie",
    "year": 2008,
    "creatorOrDirector": "Vince Gilligan",
    "country": "Estados Unidos",
    "languages": [
      "Inglés",
      "Español"
    ],
    "runtimeOrEpisodes": "5 temporadas · 62 episodios",
    "genres": [
      "Drama",
      "Thriller"
    ],
    "synopsis": "Un profesor de química ingresa al mundo criminal.",
    "paletteKey": "misterio_nocturno",
    "communityScore": 9.5,
    "communityVotes": 2500,
    "recommendationPct": 98,
    "criticsScore": 9.3,
    "criticsVotes": 50,
    "provenanceStatus": "confirmado",
    "provenanceNote": "Ficha verificada.",
    "isNewRelease": false,
    "trendingRank": 3,
    "availability": [],
    "castAndCrew": [],
    "relations": []
  }
] as TitleItem[];

describe("ExploreCatalogClient", () => {
  it("filtra por formato, despliega filtros avanzados y muestra estado vacío recuperable", () => {
    render(<ExploreCatalogClient titles={FIXTURE_TITLES} />);

    fireEvent.click(screen.getByRole("button", { name: /^anime$/i }));
    expect(screen.getAllByText(/demon slayer/i).length).toBeGreaterThan(0);

    fireEvent.click(screen.getByRole("button", { name: /^todos$/i }));

    const searchInput = screen.getByLabelText(/filtrar por título, dirección o género/i);
    fireEvent.change(searchInput, { target: { value: "zzzz-no-existe-en-catalogo-999" } });
    expect(screen.getByRole("status")).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: /restablecer filtros/i }));
    expect(screen.getAllByText(/demon slayer/i).length).toBeGreaterThan(0);
  });
});
