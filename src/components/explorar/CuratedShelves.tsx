import Link from "next/link";
import type { CuratedShelf } from "@/lib/catalog-curation";
import { GenerativeCover } from "@/components/ui/GenerativeCover";

export function CuratedShelves({ shelves }: { shelves: CuratedShelf[] }) {
  return (
    <div className="space-y-10" aria-label="Colecciones editoriales">
      {shelves.map((shelf) => (
        <section
          key={shelf.id}
          aria-labelledby={`shelf-${shelf.id}`}
          className="space-y-4"
        >
          <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[var(--cinara-accent-primary)] uppercase">
                {shelf.eyebrow}
              </p>
              <h2
                id={`shelf-${shelf.id}`}
                className="font-editorial text-2xl font-semibold text-[var(--cinara-ink-primary)]"
              >
                {shelf.title}
              </h2>
              <p className="mt-1 text-sm text-[var(--cinara-ink-secondary)]">
                {shelf.description}
              </p>
            </div>
            <span className="text-xs font-medium text-[var(--cinara-ink-muted)]">
              {shelf.items.length} títulos destacados
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {shelf.items.map((item) => (
              <Link
                key={item.id}
                href={`/titulo/${item.slug}`}
                className="group flex flex-col overflow-hidden rounded-[var(--cinara-radius-lg)] border border-[var(--cinara-border-subtle)] bg-[var(--cinara-bg-elevated)]/85 shadow-[var(--cinara-shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:shadow-[var(--cinara-shadow-elevated)]"
              >
                <div className="relative aspect-[2/3] w-full overflow-hidden">
                  <GenerativeCover
                    title={item.title}
                    year={item.year}
                    kind={item.kind}
                    creatorOrDirector={item.creatorOrDirector}
                    paletteKey={item.paletteKey}
                    size="sm"
                    decorative
                    className="rounded-none border-0"
                  />
                  {item.communityScore > 0 && (
                    <div className="absolute right-2 top-2">
                      <span className="inline-flex items-center rounded-full border border-[var(--cinara-border-subtle)] bg-[var(--cinara-bg-canvas)]/90 px-2 py-0.5 text-xs font-semibold text-[var(--cinara-ink-primary)] backdrop-blur-sm" aria-label={`Puntuación ${item.communityScore.toFixed(1)}`}>{item.communityScore.toFixed(1)}</span>
                    </div>
                  )}
                </div>
                <div className="flex flex-1 flex-col gap-1 p-3">
                  <p className="line-clamp-2 text-sm font-semibold text-[var(--cinara-ink-primary)] group-hover:text-[var(--cinara-accent-primary)]">
                    {item.title}
                  </p>
                  <p className="text-xs text-[var(--cinara-ink-muted)]">
                    {item.year} · {item.kind === "pelicula" ? "Película" : item.kind === "anime" ? "Anime" : "Serie"}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
