import Link from "next/link";
import { FeedPostCard } from "@/components/feed/FeedPostCard";
import { AppShell } from "@/components/layout/AppShell";
import { TitleCard } from "@/components/ui/TitleCard";
import {
  getTitlesBySlugs,
  MOCK_COLLECTIONS,
  MOCK_TITLES,
} from "@/data/mock-catalog";
import { MOCK_FEED_POSTS } from "@/data/mock-feed";
import { TITLE_KIND_LABELS } from "@/lib/labels";

export default function HomePage() {
  const featuredTitles = MOCK_TITLES.slice(0, 4);
  const rankingTitles = [...MOCK_TITLES]
    .sort((a, b) => b.communityScore - a.communityScore)
    .slice(0, 5);
  const recentPosts = MOCK_FEED_POSTS.slice(0, 2);

  return (
    <AppShell>
      <div className="space-y-12">
        {/* Hero editorial híbrido */}
        <section className="rounded-[var(--cinara-radius-lg)] border border-[var(--cinara-border-subtle)] bg-[var(--cinara-bg-surface)] p-6 shadow-[var(--cinara-shadow-card)] sm:p-10">
          <p className="text-xs font-semibold tracking-[0.18em] text-[var(--cinara-accent-primary)] uppercase">
            Archivo cinematográfico vivo
          </p>
          <h1 className="font-editorial mt-3 max-w-3xl text-3xl font-semibold tracking-tight text-[var(--cinara-ink-primary)] sm:text-5xl">
            «No sé qué ver. Voy a CINARA, porque quiero saber qué está disfrutando la gente de verdad».
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[var(--cinara-ink-secondary)]">
            Descubre películas, series y anime en un archivo cálido y sereno. Registra lo que ves, separa la voz comunitaria de la crítica profesional y conversa sin algoritmos de pago.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/explorar"
              className="inline-flex min-h-11 items-center rounded-[var(--cinara-radius-md)] bg-[var(--cinara-accent-primary)] px-5 py-2.5 text-sm font-medium text-[var(--cinara-ink-on-accent)] transition-colors hover:bg-[var(--cinara-accent-primary-hover)]"
            >
              Explorar catálogo curado
            </Link>
            <Link
              href="/inicio"
              className="inline-flex min-h-11 items-center rounded-[var(--cinara-radius-md)] border border-[var(--cinara-border-strong)] bg-[var(--cinara-bg-elevated)] px-5 py-2.5 text-sm font-medium text-[var(--cinara-ink-primary)] transition-colors hover:bg-[var(--cinara-bg-subtle)]"
            >
              Entrar al inicio demo (Para ti)
            </Link>
            <Link
              href="/perfil/clara-mendoza"
              className="inline-flex min-h-11 items-center rounded-[var(--cinara-radius-md)] px-4 py-2.5 text-sm font-medium text-[var(--cinara-ink-secondary)] underline-offset-4 hover:underline"
            >
              Ver perfil de ejemplo
            </Link>
          </div>
        </section>

        {/* Títulos destacados con portadas tipográficas generativas */}
        <section aria-labelledby="portada-destacados">
          <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h2
                id="portada-destacados"
                className="font-editorial text-2xl font-semibold text-[var(--cinara-ink-primary)] sm:text-3xl"
              >
                Destacados del archivo esta semana
              </h2>
              <p className="mt-1 text-sm text-[var(--cinara-ink-secondary)]">
                Fichas ficticias originales con portadas tipográficas generativas propias de CINARA.
              </p>
            </div>
            <Link
              href="/explorar"
              className="text-sm font-medium text-[var(--cinara-accent-primary)] underline-offset-4 hover:underline"
            >
              Ver todo en Explorar
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {featuredTitles.map((item) => (
              <TitleCard key={item.id} title={item} />
            ))}
          </div>
        </section>

        {/* Ranking comunitario + Colecciones editoriales */}
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <section
            aria-labelledby="portada-ranking"
            className="rounded-[var(--cinara-radius-lg)] border border-[var(--cinara-border-subtle)] bg-[var(--cinara-bg-elevated)] p-6 shadow-[var(--cinara-shadow-card)]"
          >
            <h2
              id="portada-ranking"
              className="font-editorial text-2xl font-semibold text-[var(--cinara-ink-primary)]"
            >
              Ranking por Community Score
            </h2>
            <p className="mt-1 text-xs text-[var(--cinara-ink-muted)]">
              Un voto por cuenta · La crítica verificada se muestra aparte y nunca altera este ranking.
            </p>

            <ol className="mt-4 divide-y divide-[var(--cinara-border-subtle)]">
              {rankingTitles.map((item, index) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between gap-4 py-3.5"
                >
                  <div className="flex min-w-0 items-baseline gap-3">
                    <span className="font-editorial text-lg font-semibold text-[var(--cinara-ink-muted)]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0">
                      <Link
                        href={`/titulo/${item.slug}`}
                        className="font-editorial block truncate text-lg font-semibold text-[var(--cinara-ink-primary)] underline-offset-4 hover:underline"
                      >
                        {item.title}
                      </Link>
                      <p className="text-xs text-[var(--cinara-ink-muted)]">
                        {TITLE_KIND_LABELS[item.kind]} · {item.year} · {item.recommendationPct}% recomienda
                      </p>
                    </div>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="font-editorial text-xl font-semibold text-[var(--cinara-ink-primary)]">
                      {item.communityScore.toFixed(1)}
                    </p>
                    <p className="text-[11px] text-[var(--cinara-ink-muted)]">
                      {item.communityVotes} votos
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section
            aria-labelledby="portada-colecciones"
            className="space-y-4"
          >
            <h2
              id="portada-colecciones"
              className="font-editorial text-2xl font-semibold text-[var(--cinara-ink-primary)]"
            >
              Colecciones editoriales y comunitarias
            </h2>
            {MOCK_COLLECTIONS.map((collection) => {
              const items = getTitlesBySlugs(collection.titleSlugs);
              return (
                <article
                  key={collection.id}
                  className="rounded-[var(--cinara-radius-lg)] border border-[var(--cinara-border-subtle)] bg-[var(--cinara-bg-surface)] p-5 shadow-[var(--cinara-shadow-card)]"
                >
                  <p className="text-xs font-semibold tracking-[0.12em] text-[var(--cinara-accent-primary)] uppercase">
                    {collection.origin}
                  </p>
                  <h3 className="font-editorial mt-1.5 text-xl font-semibold text-[var(--cinara-ink-primary)]">
                    {collection.title}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--cinara-ink-secondary)]">
                    {collection.subtitle}
                  </p>
                  <p className="mt-2 text-xs text-[var(--cinara-ink-muted)]">
                    Curaduría: {collection.curatorName}
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {items.map((title) => (
                      <li key={title.id}>
                        <Link
                          href={`/titulo/${title.slug}`}
                          className="inline-flex min-h-9 items-center rounded-full border border-[var(--cinara-border-default)] bg-[var(--cinara-bg-elevated)] px-3 py-1 text-xs font-medium text-[var(--cinara-ink-primary)] hover:bg-[var(--cinara-bg-subtle)]"
                        >
                          {title.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </section>
        </div>

        {/* Conversación reciente */}
        <section aria-labelledby="portada-conversacion">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
            <h2
              id="portada-conversacion"
              className="font-editorial text-2xl font-semibold text-[var(--cinara-ink-primary)]"
            >
              Conversación reciente en sala
            </h2>
            <Link
              href="/inicio"
              className="text-sm font-medium text-[var(--cinara-accent-primary)] underline-offset-4 hover:underline"
            >
              Abrir feed Para ti
            </Link>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {recentPosts.map((post) => (
              <FeedPostCard key={post.id} post={post} />
            ))}
          </div>
        </section>
      </div>
    </AppShell>
  );
}
