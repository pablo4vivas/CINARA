import type { Metadata } from "next";
import Link from "next/link";
import { ExploreCatalogClient } from "@/components/explorar/ExploreCatalogClient";
import { CuratedShelves } from "@/components/explorar/CuratedShelves";
import { buildCuratedShelves } from "@/lib/catalog-curation";
import { AppShell } from "@/components/layout/AppShell";
import {
  getTitlesBySlugs,
  MOCK_COLLECTIONS,
  MOCK_TITLES,
} from "@/data/mock-catalog";
import { TITLE_KIND_LABELS } from "@/lib/labels";

export const metadata: Metadata = {
  title: "Explorar",
};

export default function ExplorarPage() {
  const newReleases = MOCK_TITLES.filter((title) => title.isNewRelease);

  return (
    <AppShell>
      <div className="space-y-10">
        <header className="space-y-2">
          <p className="text-xs font-semibold tracking-[0.16em] text-[var(--cinara-accent-primary)] uppercase">
            Descubrimiento audiovisual
          </p>
          <h1 className="font-editorial text-3xl font-semibold tracking-tight text-[var(--cinara-ink-primary)] sm:text-4xl">
            Explorar películas, series y anime
          </h1>
          <p className="max-w-2xl text-sm text-[var(--cinara-ink-secondary)] sm:text-base">
            Combina tendencias reales, estrenos recientes, colecciones curadas y filtros avanzados sin quedar atrapado en recomendaciones repetitivas.
          </p>
        </header>

        {(() => {
        const curatedShelves = buildCuratedShelves(MOCK_TITLES);
        return (
          <>
            <CuratedShelves shelves={curatedShelves} />
            <ExploreCatalogClient titles={MOCK_TITLES} />
          </>
        );
      })()}

        {/* Estrenos y novedades */}
        <section
          aria-labelledby="explorar-estrenos-seccion"
          className="rounded-[var(--cinara-radius-lg)] border border-[var(--cinara-border-subtle)] bg-[var(--cinara-bg-surface)] p-6"
        >
          <h2
            id="explorar-estrenos-seccion"
            className="font-editorial text-2xl font-semibold text-[var(--cinara-ink-primary)]"
          >
            Estrenos y novedades recientes
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {newReleases.map((item) => (
              <Link
                key={item.id}
                href={`/titulo/${item.slug}`}
                className="rounded-[var(--cinara-radius-md)] border border-[var(--cinara-border-subtle)] bg-[var(--cinara-bg-elevated)] p-4 transition-colors hover:border-[var(--cinara-border-strong)]"
              >
                <p className="text-xs font-semibold text-[var(--cinara-accent-primary)] uppercase">
                  {TITLE_KIND_LABELS[item.kind]} · {item.year}
                </p>
                <p className="font-editorial mt-1 text-lg font-semibold text-[var(--cinara-ink-primary)]">
                  {item.title}
                </p>
                <p className="mt-1 text-xs text-[var(--cinara-ink-muted)]">
                  {item.creatorOrDirector}
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* Colecciones */}
        <section aria-labelledby="explorar-colecciones-seccion" className="space-y-4">
          <h2
            id="explorar-colecciones-seccion"
            className="font-editorial text-2xl font-semibold text-[var(--cinara-ink-primary)]"
          >
            Colecciones temáticas y colaborativas
          </h2>
          <div className="grid gap-5 md:grid-cols-2">
            {MOCK_COLLECTIONS.map((col) => {
              const items = getTitlesBySlugs(col.titleSlugs);
              return (
                <article
                  key={col.id}
                  className="rounded-[var(--cinara-radius-lg)] border border-[var(--cinara-border-subtle)] bg-[var(--cinara-bg-elevated)] p-5 shadow-[var(--cinara-shadow-card)]"
                >
                  <p className="text-xs font-semibold text-[var(--cinara-accent-primary)] uppercase">
                    {col.origin}
                  </p>
                  <h3 className="font-editorial mt-1 text-xl font-semibold text-[var(--cinara-ink-primary)]">
                    {col.title}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--cinara-ink-secondary)]">
                    {col.subtitle}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {items.map((item) => (
                      <Link
                        key={item.id}
                        href={`/titulo/${item.slug}`}
                        className="rounded-full border border-[var(--cinara-border-default)] bg-[var(--cinara-bg-surface)] px-3 py-1 text-xs font-medium text-[var(--cinara-ink-primary)] hover:bg-[var(--cinara-bg-subtle)]"
                      >
                        {item.title}
                      </Link>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </AppShell>
  );
}
