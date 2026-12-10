import type { Metadata } from "next";
import Link from "next/link";
import { ForYouFeedClient } from "@/components/feed/ForYouFeedClient";
import { AppShell } from "@/components/layout/AppShell";
import { LibraryStatusPill } from "@/components/ui/StatusPill";
import { getTitleBySlug, MOCK_TITLES } from "@/data/mock-catalog";
import { MOCK_FEED_POSTS } from "@/data/mock-feed";
import { MOCK_PROFILES, getProfileByUsername } from "@/data/mock-profiles";
import { TITLE_KIND_LABELS } from "@/lib/labels";

export const metadata: Metadata = {
  title: "Inicio (Para ti)",
};

export default function InicioDemoPage() {
  const currentUser = getProfileByUsername("clara-mendoza") ?? MOCK_PROFILES[0]!;
  const recommendedTitles = MOCK_TITLES.filter((t) =>
    ["sora-no-kaze-taller-de-cometas", "notas-desde-el-desierto-silencioso"].includes(
      t.slug,
    ),
  );
  const similarPeople = MOCK_PROFILES.filter(
    (profile) => profile.username !== currentUser.username,
  );

  return (
    <AppShell>
      <div className="space-y-10">
        {/* Cabecera estilo centro de control personal */}
        <header className="relative overflow-hidden rounded-3xl border border-white/12 bg-gradient-to-r from-[#14141e] via-[#101017] to-[#16131c] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.65)] sm:p-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-10 h-64 w-64 rounded-full bg-amber-500/15 blur-[90px]"
          />
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-mono text-xs font-bold tracking-[0.18em] text-amber-400 uppercase">
                Frecuencia personal · En vivo
              </p>
              <h1 className="font-editorial mt-2 text-3xl font-bold text-white sm:text-4xl">
                Hola, {currentUser.displayName}. Tu feed «Para ti»
              </h1>
              <p className="mt-2 max-w-2xl text-sm text-zinc-300">
                Equilibrio entre afinidad por tus gustos, diversidad de formatos y conversación real sin algoritmos de pago.
              </p>
            </div>
            <Link
              href={`/perfil/${currentUser.username}`}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-amber-400 px-5 py-2.5 text-sm font-bold text-zinc-950 shadow-[0_0_20px_rgba(251,191,36,0.25)] transition-transform hover:scale-[1.02] hover:bg-amber-300"
            >
              <span>Abrir mi biblioteca</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </header>

        <div className="grid gap-8 lg:grid-cols-[1.45fr_0.85fr]">
          {/* Columna principal: Feed de actividad */}
          <section aria-labelledby="inicio-feed-titulo">
            <div className="mb-5 flex items-center justify-between">
              <h2
                id="inicio-feed-titulo"
                className="font-editorial text-2xl font-bold text-white"
              >
                Actividad y reseñas para ti
              </h2>
              <span className="font-mono text-xs text-zinc-400">
                {MOCK_FEED_POSTS.length} transmisiones
              </span>
            </div>
            <ForYouFeedClient posts={MOCK_FEED_POSTS} />
          </section>

          {/* Barra lateral estilo telemetría y recomendaciones */}
          <aside aria-label="Recomendaciones y actividad personal" className="space-y-6">
            <section className="rounded-3xl border border-white/10 bg-[#121218]/90 p-6 backdrop-blur-md shadow-[var(--cinara-shadow-card)]">
              <p className="font-mono text-[10px] font-bold tracking-[0.18em] text-amber-400 uppercase">
                Radar nocturno
              </p>
              <h2 className="font-editorial mt-1 text-xl font-bold text-white">
                Recomendaciones para tu noche
              </h2>
              <p className="mt-1 text-xs text-zinc-400">
                Basado en tu gusto por {currentUser.favoriteGenres.slice(0, 2).join(" y ")}.
              </p>
              <ul className="mt-4 space-y-3">
                {recommendedTitles.map((title) => (
                  <li
                    key={title.id}
                    className="group rounded-2xl border border-white/8 bg-white/[0.03] p-4 transition-all hover:border-amber-400/40 hover:bg-white/[0.06]"
                  >
                    <div className="flex items-center justify-between text-[11px] font-mono text-amber-400">
                      <span>{TITLE_KIND_LABELS[title.kind]}</span>
                      <span>★ {title.communityScore.toFixed(1)}</span>
                    </div>
                    <Link
                      href={`/titulo/${title.slug}`}
                      className="font-editorial mt-1 block text-lg font-bold text-white transition-colors group-hover:text-amber-300"
                    >
                      {title.title}
                    </Link>
                    <p className="mt-1 text-xs text-zinc-400">
                      {title.creatorOrDirector} · {title.year}
                    </p>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-3xl border border-white/10 bg-[#121218]/90 p-6 backdrop-blur-md shadow-[var(--cinara-shadow-card)]">
              <p className="font-mono text-[10px] font-bold tracking-[0.18em] text-sky-400 uppercase">
                Órbita social
              </p>
              <h2 className="font-editorial mt-1 text-xl font-bold text-white">
                Gente como tú
              </h2>
              <p className="mt-1 text-xs text-zinc-400">
                Afinidad calculada por obras y géneros compartidos.
              </p>
              <ul className="mt-4 space-y-3">
                {similarPeople.map((person) => (
                  <li
                    key={person.username}
                    className="rounded-2xl border border-white/8 bg-white/[0.03] p-3.5 transition-colors hover:border-sky-400/35"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <Link
                          href={`/perfil/${person.username}`}
                          className="block truncate text-sm font-bold text-white hover:text-sky-300"
                        >
                          {person.displayName}
                        </Link>
                        <p className="truncate text-xs text-zinc-400">
                          {person.favoriteGenres.slice(0, 2).join(" · ")}
                        </p>
                      </div>
                      <span className="shrink-0 rounded-full border border-sky-400/30 bg-sky-400/10 px-2.5 py-0.5 font-mono text-xs font-bold text-sky-300">
                        {person.affinityPct}%
                      </span>
                    </div>
                    {/* Barra visual de afinidad */}
                    <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                      <div
                        style={{ width: `${person.affinityPct}%` }}
                        className="h-full rounded-full bg-gradient-to-r from-sky-400 to-amber-400"
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-3xl border border-white/10 bg-[#121218]/90 p-6 backdrop-blur-md shadow-[var(--cinara-shadow-card)]">
              <h2 className="font-editorial text-xl font-bold text-white">
                Tu seguimiento reciente
              </h2>
              <ul className="mt-3.5 space-y-3">
                {currentUser.library.slice(0, 3).map((entry) => {
                  const title = getTitleBySlug(entry.titleSlug);
                  if (!title) return null;
                  return (
                    <li
                      key={entry.titleSlug}
                      className="flex items-center justify-between gap-2 text-sm"
                    >
                      <Link
                        href={`/titulo/${title.slug}`}
                        className="truncate font-medium text-zinc-200 transition-colors hover:text-amber-300"
                      >
                        {title.title}
                      </Link>
                      <LibraryStatusPill status={entry.status} />
                    </li>
                  );
                })}
              </ul>
            </section>
          </aside>
        </div>
      </div>
    </AppShell>
  );
}
