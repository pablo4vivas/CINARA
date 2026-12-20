import Link from "next/link";
import { FeedPostCard } from "@/components/feed/FeedPostCard";
import { HeroSpotlight } from "@/components/home/HeroSpotlight";
import { AppShell } from "@/components/layout/AppShell";
import { GenerativeCover } from "@/components/ui/GenerativeCover";
import { ScoreBadge } from "@/components/ui/ScoreBadge";
import { TitleCard } from "@/components/ui/TitleCard";
import {
  getTitlesBySlugs,
  MOCK_COLLECTIONS,
  MOCK_TITLES,
} from "@/data/mock-catalog";
import { MOCK_FEED_POSTS } from "@/data/mock-feed";
import { TITLE_KIND_LABELS } from "@/lib/labels";

export default function HomePage() {
  const moviesPool = MOCK_TITLES.filter((t) => t.kind === "pelicula").sort((a, b) => b.year - a.year || b.communityScore - a.communityScore);
  const seriesPool = MOCK_TITLES.filter((t) => t.kind === "serie").sort((a, b) => b.year - a.year || b.communityScore - a.communityScore);
  const animePool = MOCK_TITLES.filter((t) => t.kind === "anime").sort((a, b) => b.communityScore - a.communityScore);
  const spotlightTitles = [moviesPool[0], seriesPool[0], moviesPool[1], animePool[0]].filter((t): t is NonNullable<typeof t> => Boolean(t));
  const leadFeature = moviesPool[0] ?? MOCK_TITLES[0]!;
  const secondaryFeatures = [seriesPool[0], moviesPool[1], seriesPool[1]].filter((t): t is NonNullable<typeof t> => Boolean(t));
  const rankingTitles = [...MOCK_TITLES]
    .sort((a, b) => b.communityScore - a.communityScore)
    .slice(0, 5);
  const recentPosts = MOCK_FEED_POSTS.slice(0, 2);

  const universeCards = [
    {
      label: "Cine & Largometrajes",
      tag: "UNIVERSO 01",
      desc: "Estrenos independientes, ciencia ficción y clásicos restaurados.",
      href: "/explorar?tipo=pelicula",
      accent: "from-blue-600/20 to-transparent border-blue-500/25 hover:border-blue-500/60",
    },
    {
      label: "Series & Miniseries",
      tag: "UNIVERSO 02",
      desc: "Narrativas episódicas debatidas capítulo a capítulo sin spoilers.",
      href: "/explorar?tipo=serie",
      accent: "from-sky-500/20 to-transparent border-sky-400/25 hover:border-sky-400/60",
    },
    {
      label: "Anime & Animación",
      tag: "UNIVERSO 03",
      desc: "Obras de autor, temporadas en emisión y joyas de culto.",
      href: "/explorar?tipo=anime",
      accent: "from-emerald-500/20 to-transparent border-emerald-400/25 hover:border-emerald-400/60",
    },
  ];

  return (
    <AppShell>
      <div className="space-y-14">
        {/* 1. Escenario Principal Interactivo (Estilo NASA) */}
        <HeroSpotlight titles={spotlightTitles} />

        {/* 2. Navegación por Universos Audiovisuales */}
        <section aria-label="Explorar por formato" className="grid gap-4 md:grid-cols-3">
          {universeCards.map((u) => (
            <Link
              key={u.tag}
              href={u.href}
              className={`group relative overflow-hidden rounded-2xl border bg-gradient-to-br bg-[#121218] p-5 transition-all duration-300 hover:-translate-y-1 ${u.accent}`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] font-bold tracking-[0.18em] text-zinc-400">
                  {u.tag}
                </span>
                <span className="text-sm text-zinc-400 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-white">
                  ↗
                </span>
              </div>
              <h2 className="font-editorial mt-2 text-xl font-bold text-white">
                {u.label}
              </h2>
              <p className="mt-1.5 text-sm text-zinc-400">
                {u.desc}
              </p>
            </Link>
          ))}
        </section>

        {/* 3. Mosaico Asimétrico Bento: Destacados del archivo */}
        <section aria-labelledby="portada-destacados">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="font-mono text-xs font-bold tracking-[0.18em] text-blue-400 uppercase">
                En cartelera comunitaria
              </p>
              <h2
                id="portada-destacados"
                className="font-editorial mt-1 text-3xl font-bold text-white sm:text-4xl"
              >
                Destacados del archivo esta semana
              </h2>
            </div>
            <Link
              href="/explorar"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-blue-500/50 hover:text-slate-200"
            >
              <span>Explorar todo el catálogo</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
            {/* Tarjeta Principal Gigante (Bento Lead) */}
            <article className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/12 bg-gradient-to-b from-[#181822] to-[#101016] p-6 shadow-[0_20px_50px_rgba(0,0,0,0.6)] transition-all duration-300 hover:border-blue-500/45 sm:p-8">
              <div className="grid gap-6 sm:grid-cols-[180px_1fr] sm:items-center">
                <Link href={`/titulo/${leadFeature.slug}`} className="block">
                  <GenerativeCover
                    title={leadFeature.title}
                    year={leadFeature.year}
                    creatorOrDirector={leadFeature.creatorOrDirector}
                    kind={leadFeature.kind}
                    paletteKey={leadFeature.paletteKey}
                    primaryGenre={leadFeature.genres[0]}
                    size="md"
                    decorative
                  />
                </Link>

                <div className="space-y-3">
                  <span className="inline-block rounded-full bg-blue-500/15 px-3 py-1 font-mono text-[11px] font-bold tracking-wider text-slate-200 uppercase">
                    Obra focal · {TITLE_KIND_LABELS[leadFeature.kind]}
                  </span>
                  <h3 className="font-editorial text-2xl font-bold text-white transition-colors group-hover:text-slate-200 sm:text-3xl">
                    <Link href={`/titulo/${leadFeature.slug}`}>
                      {leadFeature.title}
                    </Link>
                  </h3>
                  <p className="text-xs font-medium text-zinc-400">
                    {leadFeature.creatorOrDirector} · {leadFeature.year} · {leadFeature.country}
                  </p>
                  <p className="text-sm leading-relaxed text-zinc-300">
                    {leadFeature.synopsis}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
                <ScoreBadge
                  communityScore={leadFeature.communityScore}
                  communityVotes={leadFeature.communityVotes}
                  recommendationPct={leadFeature.recommendationPct}
                  criticsScore={leadFeature.criticsScore}
                  criticsVotes={leadFeature.criticsVotes}
                  compact
                />
                <Link
                  href={`/titulo/${leadFeature.slug}`}
                  className="text-xs font-bold tracking-wider text-blue-400 uppercase hover:text-slate-200"
                >
                  Abrir ficha →
                </Link>
              </div>
            </article>

            {/* Columna derecha: Tarjetas satélite apiladas */}
            <div className="flex flex-col justify-between gap-4">
              {secondaryFeatures.map((item) => (
                <TitleCard key={item.id} title={item} />
              ))}
            </div>
          </div>
        </section>

        {/* 4. Ranking comunitario + Colecciones editoriales */}
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <section
            aria-labelledby="portada-ranking"
            className="rounded-3xl border border-white/10 bg-[#121218]/90 p-6 backdrop-blur-md shadow-[var(--cinara-shadow-card)] sm:p-8"
          >
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="font-mono text-[11px] font-bold tracking-[0.18em] text-sky-400 uppercase">
                  Telemetría de votos
                </p>
                <h2
                  id="portada-ranking"
                  className="font-editorial mt-1 text-2xl font-bold text-white"
                >
                  Ranking por Community Score
                </h2>
              </div>
            </div>
            <p className="mt-1.5 text-xs text-zinc-400">
              Un voto por cuenta · La crítica verificada se muestra aparte y nunca altera este ranking.
            </p>

            <ol className="mt-5 divide-y divide-white/8">
              {rankingTitles.map((item, index) => (
                <li
                  key={item.id}
                  className="group flex items-center justify-between gap-4 py-3.5 transition-colors hover:bg-white/[0.02] px-2 rounded-xl"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span className="font-mono text-lg font-bold text-blue-400/80">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0">
                      <Link
                        href={`/titulo/${item.slug}`}
                        className="font-editorial block truncate text-lg font-bold text-white transition-colors group-hover:text-slate-200"
                      >
                        {item.title}
                      </Link>
                      <p className="text-xs text-zinc-400">
                        {TITLE_KIND_LABELS[item.kind]} · {item.year} · {item.recommendationPct}% recomienda
                      </p>
                    </div>
                  </div>
                  <div className="shrink-0 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-right">
                    <p className="font-mono text-lg font-bold text-slate-200">
                      {item.communityScore.toFixed(1)}
                    </p>
                    <p className="text-[10px] text-zinc-400">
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
            <div>
              <p className="font-mono text-[11px] font-bold tracking-[0.18em] text-blue-400 uppercase">
                Rutas curadas
              </p>
              <h2
                id="portada-colecciones"
                className="font-editorial mt-1 text-2xl font-bold text-white"
              >
                Colecciones editoriales y comunitarias
              </h2>
            </div>

            {MOCK_COLLECTIONS.map((collection) => {
              const items = getTitlesBySlugs(collection.titleSlugs);
              return (
                <article
                  key={collection.id}
                  className="rounded-3xl border border-white/10 bg-[#14141c] p-6 shadow-[var(--cinara-shadow-card)] transition-all hover:border-white/20"
                >
                  <p className="font-mono text-[11px] font-bold tracking-[0.14em] text-blue-400 uppercase">
                    {collection.origin}
                  </p>
                  <h3 className="font-editorial mt-1.5 text-xl font-bold text-white">
                    {collection.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-zinc-300">
                    {collection.subtitle}
                  </p>
                  <p className="mt-2 text-xs text-zinc-400">
                    Curaduría: {collection.curatorName}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {items.map((title) => (
                      <li key={title.id}>
                        <Link
                          href={`/titulo/${title.slug}`}
                          className="inline-flex min-h-9 items-center rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-xs font-semibold text-zinc-200 transition-colors hover:border-blue-500/50 hover:bg-blue-500/10 hover:text-slate-100"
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

        {/* 5. Conversación reciente */}
        <section aria-labelledby="portada-conversacion">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="font-mono text-[11px] font-bold tracking-[0.18em] text-emerald-400 uppercase">
                Transmisiones en sala
              </p>
              <h2
                id="portada-conversacion"
                className="font-editorial mt-1 text-2xl font-bold text-white sm:text-3xl"
              >
                Conversación reciente en comunidad
              </h2>
            </div>
            <Link
              href="/inicio"
              className="text-sm font-semibold text-blue-400 underline-offset-4 hover:underline"
            >
              Abrir feed Para ti →
            </Link>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {recentPosts.map((post) => (
              <FeedPostCard key={post.id} post={post} />
            ))}
          </div>
        </section>
              {/* Cierre de conversión editorial */}
        <section
          aria-label="Crear cuenta en CINARA"
          className="relative overflow-hidden rounded-2xl border border-blue-500/25 bg-gradient-to-br from-blue-600/15 via-[var(--cinara-bg-elevated)] to-[var(--cinara-bg-surface)] p-6 sm:p-8"
        >
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-[11px] font-bold tracking-[0.18em] text-[var(--cinara-accent-primary)] uppercase">
              Comunidad CINARA
            </p>
            <h2 className="font-editorial text-2xl font-bold text-[var(--cinara-ink-primary)] sm:text-3xl">
              Llevá tu propio diario audiovisual sin spoilers
            </h2>
            <p className="text-sm leading-relaxed text-[var(--cinara-ink-secondary)]">
              Registrá lo que ya viste, puntuá con criterio, armá listas temáticas y descubrí {MOCK_TITLES.length} títulos curados con procedencia verificada.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/acceso"
                className="inline-flex min-h-11 items-center rounded-[var(--cinara-radius-md)] bg-[var(--cinara-accent-primary)] px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                Crear cuenta gratis
              </Link>
              <Link
                href="/explorar"
                className="inline-flex min-h-11 items-center rounded-[var(--cinara-radius-md)] border border-[var(--cinara-border-strong)] bg-[var(--cinara-bg-surface)] px-5 py-2.5 text-sm font-medium text-[var(--cinara-ink-primary)] transition-colors hover:bg-[var(--cinara-bg-subtle)]"
              >
                Explorar los {MOCK_TITLES.length} títulos
              </Link>
            </div>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
