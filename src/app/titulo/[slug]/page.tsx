import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { WriteReviewForm } from "@/components/titulo/WriteReviewForm";
import { fetchReviews } from "@/lib/supabase/reviews";
import { FeedPostCard } from "@/components/feed/FeedPostCard";
import { AppShell } from "@/components/layout/AppShell";
import { TitleDemoActions } from "@/components/titulo/TitleDemoActions";
import { GenerativeCover } from "@/components/ui/GenerativeCover";
import { ScoreBadge } from "@/components/ui/ScoreBadge";
import { StateNotice } from "@/components/ui/StateNotice";
import { ProvenancePill } from "@/components/ui/StatusPill";
import { getTitleBySlug, MOCK_TITLES } from "@/data/mock-catalog";
import { getPostsByTitleSlug } from "@/data/mock-feed";
import { TITLE_KIND_LABELS } from "@/lib/labels";

interface TitlePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return MOCK_TITLES.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: TitlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const title = getTitleBySlug(slug);
  if (!title) {
    return {
      title: "Ficha audiovisual | CINARA",
      description: "Explorá películas, series y anime con curaduría editorial y trazabilidad en CINARA.",
    };
  }

  const kindLabel = TITLE_KIND_LABELS[title.kind] ?? title.kind;
  const fullTitle = `${title.title} (${title.year}) — ${kindLabel} | CINARA`;
  const description = title.synopsis
    ? `${title.synopsis} (${title.year} · ${title.creatorOrDirector})`
    : `Descubrí ${title.title} (${title.year}), ${kindLabel.toLowerCase()} en CINARA.`;

  return {
    title: fullTitle,
    description,
    openGraph: {
      title: fullTitle,
      description,
      type: "article",
      locale: "es_AR",
      siteName: "CINARA",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}

export default async function TitleDetailPage({ params }: TitlePageProps) {
  const { slug } = await params;
  const title = getTitleBySlug(slug);

  if (!title) {
    notFound();
  }

  const relatedPosts = getPostsByTitleSlug(title.slug);

  return (
    <AppShell>
      <div className="space-y-10">
        <nav aria-label="Ruta de navegación" className="text-xs text-[var(--cinara-ink-muted)]">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/explorar" className="hover:underline">
                Explorar
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="font-medium text-[var(--cinara-ink-primary)]">
              {title.title}
            </li>
          </ol>
        </nav>

        {/* Cabecera híbrida de la ficha */}
        <section className="grid gap-8 rounded-[var(--cinara-radius-lg)] border border-[var(--cinara-border-subtle)] bg-[var(--cinara-bg-elevated)] p-6 shadow-[var(--cinara-shadow-card)] md:grid-cols-[240px_1fr] lg:grid-cols-[270px_1fr]">
          <div className="mx-auto w-full max-w-[260px] md:mx-0">
            <GenerativeCover
              title={title.title}
              year={title.year}
              creatorOrDirector={title.creatorOrDirector}
              kind={title.kind}
              paletteKey={title.paletteKey}
              primaryGenre={title.genres[0]}
              size="lg"
            />
          </div>

          <div className="space-y-5">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[var(--cinara-bg-subtle)] px-3 py-1 text-xs font-semibold tracking-[0.1em] text-[var(--cinara-accent-primary)] uppercase">
                  {TITLE_KIND_LABELS[title.kind]}
                </span>
                <ProvenancePill status={title.provenanceStatus} />
              </div>

              <h1 className="font-editorial text-3xl font-semibold tracking-tight text-[var(--cinara-ink-primary)] sm:text-4xl">
                {title.title}
              </h1>

              {title.originalTitle !== title.title ? (
                <p className="text-sm text-[var(--cinara-ink-muted)]">
                  Título original: <span className="font-medium">{title.originalTitle}</span>
                </p>
              ) : null}

              <p className="text-sm text-[var(--cinara-ink-secondary)]">
                {title.year} · {title.creatorOrDirector} · {title.country} ·{" "}
                {title.runtimeOrEpisodes}
                {title.animeFormat ? ` · ${title.animeFormat}` : ""}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {title.genres.map((genre) => (
                <span
                  key={genre}
                  className="rounded-full border border-[var(--cinara-border-subtle)] bg-[var(--cinara-bg-surface)] px-3 py-1 text-xs font-medium text-[var(--cinara-ink-secondary)]"
                >
                  {genre}
                </span>
              ))}
            </div>

            <p className="text-base leading-relaxed text-[var(--cinara-ink-primary)]">
              {title.synopsis}
            </p>

            <ScoreBadge
              communityScore={title.communityScore}
              communityVotes={title.communityVotes}
              recommendationPct={title.recommendationPct}
              criticsScore={title.criticsScore}
              criticsVotes={title.criticsVotes}
            />

            <p className="text-xs text-[var(--cinara-ink-muted)]">
              Procedencia del registro: {title.provenanceNote}
            </p>
          </div>
        </section>

        {/* Seguimiento y valoración demo */}
        <TitleDemoActions titleSlug={title.slug} titleName={title.title} />

        {/* Disponibilidad, reparto y relaciones */}
        <div className="grid gap-6 lg:grid-cols-2">
          <section
            aria-labelledby="donde-ver-titulo"
            className="rounded-[var(--cinara-radius-lg)] border border-[var(--cinara-border-subtle)] bg-[var(--cinara-bg-elevated)] p-5 shadow-[var(--cinara-shadow-card)]"
          >
            <h2
              id="donde-ver-titulo"
              className="font-editorial text-xl font-semibold text-[var(--cinara-ink-primary)]"
            >
              Dónde ver legalmente (datos de muestra)
            </h2>
            {title.availability.length === 0 ? (
              <div className="mt-3">
                <StateNotice
                  variant="info"
                  title="Disponibilidad no confirmada"
                  description="Aún no hay proveedores autorizados registrados para este título en tu región."
                />
              </div>
            ) : (
              <ul className="mt-3 space-y-2.5">
                {title.availability.map((entry) => (
                  <li
                    key={`${entry.country}-${entry.platform}`}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-[var(--cinara-radius-md)] border border-[var(--cinara-border-subtle)] bg-[var(--cinara-bg-surface)] p-3 text-sm"
                  >
                    <div>
                      <p className="font-semibold text-[var(--cinara-ink-primary)]">
                        {entry.platform}
                      </p>
                      <p className="text-xs text-[var(--cinara-ink-muted)]">
                        {entry.country} · {entry.modality}
                      </p>
                    </div>
                    <span className="text-xs text-[var(--cinara-ink-muted)]">
                      Actualizado: {entry.updatedAt}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section
            aria-labelledby="equipo-y-relaciones"
            className="space-y-5 rounded-[var(--cinara-radius-lg)] border border-[var(--cinara-border-subtle)] bg-[var(--cinara-bg-elevated)] p-5 shadow-[var(--cinara-shadow-card)]"
          >
            <div>
              <h2
                id="equipo-y-relaciones"
                className="font-editorial text-xl font-semibold text-[var(--cinara-ink-primary)]"
              >
                Equipo e idiomas
              </h2>
              <p className="mt-1 text-xs text-[var(--cinara-ink-muted)]">
                Idiomas: {title.languages.join(" · ")}
              </p>
              <ul className="mt-3 divide-y divide-[var(--cinara-border-subtle)] text-sm">
                {title.castAndCrew.map((person) => (
                  <li
                    key={`${person.name}-${person.role}`}
                    className="flex items-center justify-between gap-3 py-2"
                  >
                    <span className="font-medium text-[var(--cinara-ink-primary)]">
                      {person.name}
                    </span>
                    <span className="text-xs text-[var(--cinara-ink-muted)]">
                      {person.role}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {title.relations.length > 0 ? (
              <div className="border-t border-[var(--cinara-border-subtle)] pt-4">
                <h3 className="text-xs font-semibold tracking-[0.12em] text-[var(--cinara-ink-muted)] uppercase">
                  Obras relacionadas en CINARA
                </h3>
                <ul className="mt-2.5 space-y-2">
                  {title.relations.map((rel) => (
                    <li key={rel.slug}>
                      <Link
                        href={`/titulo/${rel.slug}`}
                        className="flex items-center justify-between rounded-[var(--cinara-radius-sm)] border border-[var(--cinara-border-subtle)] bg-[var(--cinara-bg-surface)] px-3 py-2 text-sm hover:border-[var(--cinara-border-strong)]"
                      >
                        <span className="font-medium text-[var(--cinara-ink-primary)]">
                          {rel.title}
                        </span>
                        <span className="text-xs text-[var(--cinara-ink-muted)]">
                          {rel.relationType}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </section>
        </div>

        {/* Conversaciones vinculadas al título */}
        <section aria-labelledby="ficha-conversaciones">
          <h2
            id="ficha-conversaciones"
            className="font-editorial mb-4 text-2xl font-semibold text-[var(--cinara-ink-primary)]"
          >
            Reseñas y debates sobre este título
          </h2>
          <WriteReviewForm titleSlug={title.slug} />
          {relatedPosts.length === 0 ? (
            <StateNotice
              variant="empty"
              title="Aún no hay reseñas publicadas para este título"
              description="Cuando el flujo social se conecte en Sprint 4, las primeras opiniones aparecerán aquí."
              actionHref="/inicio"
              actionLabel="Ver otras conversaciones en Para ti"
            />
          ) : (
            <div className="grid gap-5 md:grid-cols-2">
              {relatedPosts.map((post) => (
                <FeedPostCard key={post.id} post={post} hideTitleLink />
              ))}
            </div>
          )}
        </section>
      </div>
    </AppShell>
  );
}
