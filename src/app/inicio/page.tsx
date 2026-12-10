import type { Metadata } from "next";
import Link from "next/link";
import { ForYouFeedClient } from "@/components/feed/ForYouFeedClient";
import { AppShell } from "@/components/layout/AppShell";
import { LibraryStatusPill } from "@/components/ui/StatusPill";
import { getTitleBySlug, MOCK_TITLES } from "@/data/mock-catalog";
import { MOCK_FEED_POSTS } from "@/data/mock-feed";
import { MOCK_PROFILES, getProfileByUsername } from "@/data/mock-profiles";

export const metadata: Metadata = {
  title: "Inicio (Para ti · Demo)",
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
      <div className="space-y-8">
        <header className="rounded-[var(--cinara-radius-lg)] border border-[var(--cinara-border-subtle)] bg-[var(--cinara-bg-surface)] p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[var(--cinara-accent-primary)] uppercase">
                Inicio autenticado de demostración (sin sesión real en Sprint 0)
              </p>
              <h1 className="font-editorial mt-2 text-3xl font-semibold text-[var(--cinara-ink-primary)]">
                Hola, {currentUser.displayName}. Tu feed «Para ti»
              </h1>
            </div>
            <Link
              href={`/perfil/${currentUser.username}`}
              className="inline-flex min-h-10 items-center rounded-[var(--cinara-radius-md)] border border-[var(--cinara-border-strong)] bg-[var(--cinara-bg-elevated)] px-4 py-2 text-sm font-medium text-[var(--cinara-ink-primary)] hover:bg-[var(--cinara-bg-subtle)]"
            >
              Abrir mi biblioteca
            </Link>
          </div>
          <p className="mt-2 max-w-3xl text-sm text-[var(--cinara-ink-secondary)]">
            Equilibrio entre afinidad por tus gustos, diversidad de formatos y conversación sin premios artificiales por seguidores o pagos.
          </p>
        </header>

        <div className="grid gap-8 lg:grid-cols-[1.45fr_0.85fr]">
          <section aria-labelledby="inicio-feed-titulo">
            <h2
              id="inicio-feed-titulo"
              className="font-editorial mb-4 text-2xl font-semibold text-[var(--cinara-ink-primary)]"
            >
              Actividad y reseñas para ti
            </h2>
            <ForYouFeedClient posts={MOCK_FEED_POSTS} />
          </section>

          <aside aria-label="Recomendaciones y actividad personal" className="space-y-6">
            <section className="rounded-[var(--cinara-radius-lg)] border border-[var(--cinara-border-subtle)] bg-[var(--cinara-bg-elevated)] p-5 shadow-[var(--cinara-shadow-card)]">
              <h2 className="font-editorial text-xl font-semibold text-[var(--cinara-ink-primary)]">
                Recomendaciones para tu noche
              </h2>
              <p className="mt-1 text-xs text-[var(--cinara-ink-muted)]">
                Basado en tu gusto por {currentUser.favoriteGenres.slice(0, 2).join(" y ")}.
              </p>
              <ul className="mt-4 space-y-3">
                {recommendedTitles.map((title) => (
                  <li
                    key={title.id}
                    className="rounded-[var(--cinara-radius-md)] border border-[var(--cinara-border-subtle)] bg-[var(--cinara-bg-surface)] p-3.5"
                  >
                    <Link
                      href={`/titulo/${title.slug}`}
                      className="font-editorial text-lg font-semibold text-[var(--cinara-ink-primary)] underline-offset-4 hover:underline"
                    >
                      {title.title}
                    </Link>
                    <p className="mt-1 text-xs text-[var(--cinara-ink-secondary)]">
                      {title.creatorOrDirector} · {title.communityScore.toFixed(1)} Comunidad
                    </p>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-[var(--cinara-radius-lg)] border border-[var(--cinara-border-subtle)] bg-[var(--cinara-bg-elevated)] p-5 shadow-[var(--cinara-shadow-card)]">
              <h2 className="font-editorial text-xl font-semibold text-[var(--cinara-ink-primary)]">
                Gente como tú
              </h2>
              <p className="mt-1 text-xs text-[var(--cinara-ink-muted)]">
                Afinidad calculada por obras y géneros compartidos, nunca por número de seguidores.
              </p>
              <ul className="mt-4 space-y-3">
                {similarPeople.map((person) => (
                  <li
                    key={person.username}
                    className="flex items-center justify-between gap-3 rounded-[var(--cinara-radius-md)] border border-[var(--cinara-border-subtle)] bg-[var(--cinara-bg-surface)] p-3"
                  >
                    <div className="min-w-0">
                      <Link
                        href={`/perfil/${person.username}`}
                        className="block truncate text-sm font-semibold text-[var(--cinara-ink-primary)] underline-offset-4 hover:underline"
                      >
                        {person.displayName}
                      </Link>
                      <p className="truncate text-xs text-[var(--cinara-ink-muted)]">
                        {person.favoriteGenres.slice(0, 2).join(" · ")}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full bg-[var(--cinara-bg-elevated)] px-2.5 py-1 text-xs font-semibold text-[var(--cinara-accent-secondary)]">
                      {person.affinityPct}% afinidad
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-[var(--cinara-radius-lg)] border border-[var(--cinara-border-subtle)] bg-[var(--cinara-bg-elevated)] p-5 shadow-[var(--cinara-shadow-card)]">
              <h2 className="font-editorial text-xl font-semibold text-[var(--cinara-ink-primary)]">
                Tu seguimiento reciente
              </h2>
              <ul className="mt-3 space-y-2.5">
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
                        className="truncate font-medium text-[var(--cinara-ink-primary)] underline-offset-4 hover:underline"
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
