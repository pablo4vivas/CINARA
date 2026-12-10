"use client";

import { useMemo, useState } from "react";
import { StateNotice } from "@/components/ui/StateNotice";
import { TitleCard } from "@/components/ui/TitleCard";
import { TITLE_KIND_LABELS } from "@/lib/labels";
import type { TitleItem, TitleKind } from "@/types/cinara";

type KindFilter = "todos" | TitleKind;
type SortOption = "tendencia" | "puntuacion" | "recientes";

interface ExploreCatalogClientProps {
  titles: TitleItem[];
}

export function ExploreCatalogClient({ titles }: ExploreCatalogClientProps) {
  const [kindFilter, setKindFilter] = useState<KindFilter>("todos");
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("tendencia");
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [genreFilter, setGenreFilter] = useState("todos");
  const [onlyNewReleases, setOnlyNewReleases] = useState(false);
  const [minScore, setMinScore] = useState<number>(0);

  const availableGenres = useMemo(() => {
    const set = new Set<string>();
    for (const item of titles) {
      for (const genre of item.genres) {
        set.add(genre);
      }
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b, "es"));
  }, [titles]);

  const filteredTitles = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    const matches = titles.filter((item) => {
      if (kindFilter !== "todos" && item.kind !== kindFilter) return false;
      if (genreFilter !== "todos" && !item.genres.includes(genreFilter)) return false;
      if (onlyNewReleases && !item.isNewRelease) return false;
      if (item.communityScore < minScore) return false;

      if (normalizedQuery) {
        const haystack = [
          item.title,
          item.originalTitle,
          item.creatorOrDirector,
          ...item.genres,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(normalizedQuery)) return false;
      }

      return true;
    });

    return [...matches].sort((a, b) => {
      if (sortBy === "puntuacion") {
        return b.communityScore - a.communityScore;
      }
      if (sortBy === "recientes") {
        return b.year - a.year;
      }
      return (a.trendingRank ?? 99) - (b.trendingRank ?? 99);
    });
  }, [genreFilter, kindFilter, minScore, onlyNewReleases, query, sortBy, titles]);

  const resetFilters = () => {
    setKindFilter("todos");
    setQuery("");
    setSortBy("tendencia");
    setGenreFilter("todos");
    setOnlyNewReleases(false);
    setMinScore(0);
  };

  return (
    <section aria-labelledby="explorar-catalogo-titulo" className="space-y-6">
      <div className="rounded-[var(--cinara-radius-lg)] border border-[var(--cinara-border-subtle)] bg-[var(--cinara-bg-elevated)] p-5 shadow-[var(--cinara-shadow-card)]">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2
              id="explorar-catalogo-titulo"
              className="font-editorial text-2xl font-semibold text-[var(--cinara-ink-primary)]"
            >
              Catálogo curado e intereses
            </h2>
            <p className="mt-1 text-sm text-[var(--cinara-ink-secondary)]">
              Filtros básicos visibles y opciones avanzadas desplegables sobre datos de muestra.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filtrar por formato"
            className="flex flex-wrap gap-2"
          >
            {(["todos", "pelicula", "serie", "anime"] as KindFilter[]).map(
              (option) => {
                const active = kindFilter === option;
                const label =
                  option === "todos" ? "Todos" : TITLE_KIND_LABELS[option];
                return (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setKindFilter(option)}
                    className={`min-h-10 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                      active
                        ? "border-[var(--cinara-accent-primary)] bg-[var(--cinara-accent-primary)] text-[var(--cinara-ink-on-accent)]"
                        : "border-[var(--cinara-border-default)] bg-[var(--cinara-bg-surface)] text-[var(--cinara-ink-secondary)] hover:bg-[var(--cinara-bg-subtle)]"
                    }`}
                  >
                    {label}
                  </button>
                );
              },
            )}
          </div>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_220px_auto]">
          <div>
            <label
              htmlFor="explorar-busqueda"
              className="block text-xs font-semibold text-[var(--cinara-ink-muted)] uppercase"
            >
              Filtrar por título, dirección o género
            </label>
            <input
              id="explorar-busqueda"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Ej. Atacama, anime, misterio…"
              className="mt-1.5 w-full min-h-11 rounded-[var(--cinara-radius-md)] border border-[var(--cinara-border-default)] bg-[var(--cinara-bg-canvas)] px-3.5 py-2 text-sm text-[var(--cinara-ink-primary)] placeholder:text-[var(--cinara-ink-muted)]"
            />
          </div>

          <div>
            <label
              htmlFor="explorar-orden"
              className="block text-xs font-semibold text-[var(--cinara-ink-muted)] uppercase"
            >
              Ordenar por
            </label>
            <select
              id="explorar-orden"
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value as SortOption)}
              className="mt-1.5 w-full min-h-11 rounded-[var(--cinara-radius-md)] border border-[var(--cinara-border-default)] bg-[var(--cinara-bg-canvas)] px-3 py-2 text-sm text-[var(--cinara-ink-primary)]"
            >
              <option value="tendencia">Tendencias CINARA</option>
              <option value="puntuacion">Mayor Community Score</option>
              <option value="recientes">Estrenos más recientes</option>
            </select>
          </div>

          <div className="flex items-end">
            <button
              type="button"
              aria-expanded={showAdvanced}
              aria-controls="explorar-filtros-avanzados"
              onClick={() => setShowAdvanced((prev) => !prev)}
              className="inline-flex min-h-11 w-full items-center justify-center rounded-[var(--cinara-radius-md)] border border-[var(--cinara-border-strong)] bg-[var(--cinara-bg-surface)] px-4 py-2 text-sm font-medium text-[var(--cinara-ink-primary)] transition-colors hover:bg-[var(--cinara-bg-subtle)] lg:w-auto"
            >
              {showAdvanced ? "Ocultar filtros avanzados" : "Filtros avanzados"}
            </button>
          </div>
        </div>

        {showAdvanced ? (
          <div
            id="explorar-filtros-avanzados"
            className="mt-4 grid gap-4 rounded-[var(--cinara-radius-md)] border border-[var(--cinara-border-subtle)] bg-[var(--cinara-bg-surface)] p-4 sm:grid-cols-3"
          >
            <div>
              <label
                htmlFor="explorar-genero"
                className="block text-xs font-semibold text-[var(--cinara-ink-muted)] uppercase"
              >
                Género específico
              </label>
              <select
                id="explorar-genero"
                value={genreFilter}
                onChange={(event) => setGenreFilter(event.target.value)}
                className="mt-1.5 w-full min-h-10 rounded-[var(--cinara-radius-sm)] border border-[var(--cinara-border-default)] bg-[var(--cinara-bg-elevated)] px-3 py-1.5 text-sm text-[var(--cinara-ink-primary)]"
              >
                <option value="todos">Todos los géneros</option>
                {availableGenres.map((genre) => (
                  <option key={genre} value={genre}>
                    {genre}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="explorar-nota-minima"
                className="block text-xs font-semibold text-[var(--cinara-ink-muted)] uppercase"
              >
                Community Score mínimo: {minScore > 0 ? minScore.toFixed(1) : "Sin mínimo"}
              </label>
              <input
                id="explorar-nota-minima"
                type="range"
                min={0}
                max={9.5}
                step={0.5}
                value={minScore}
                onChange={(event) => setMinScore(Number(event.target.value))}
                className="mt-3 w-full accent-[var(--cinara-accent-primary)]"
              />
            </div>

            <div className="flex items-center gap-2.5 pt-2 sm:pt-5">
              <input
                id="explorar-estrenos"
                type="checkbox"
                checked={onlyNewReleases}
                onChange={(event) => setOnlyNewReleases(event.target.checked)}
                className="h-4 w-4 accent-[var(--cinara-accent-primary)]"
              />
              <label
                htmlFor="explorar-estrenos"
                className="text-sm font-medium text-[var(--cinara-ink-primary)]"
              >
                Solo estrenos y novedades
              </label>
            </div>
          </div>
        ) : null}
      </div>

      {filteredTitles.length === 0 ? (
        <StateNotice
          variant="empty"
          title="No hay títulos que coincidan con esos filtros"
          description="Prueba ampliando el género, bajando la puntuación mínima o restableciendo los filtros activos."
          onRetry={resetFilters}
          retryLabel="Restablecer filtros"
        />
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {filteredTitles.map((item) => (
            <TitleCard key={item.id} title={item} />
          ))}
        </div>
      )}
    </section>
  );
}
