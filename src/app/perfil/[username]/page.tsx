import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FeedPostCard } from "@/components/feed/FeedPostCard";
import { AppShell } from "@/components/layout/AppShell";
import { StateNotice } from "@/components/ui/StateNotice";
import {
  LibraryStatusPill,
  ProfileRolePill,
} from "@/components/ui/StatusPill";
import { getTitleBySlug } from "@/data/mock-catalog";
import { getPostsByAuthor } from "@/data/mock-feed";
import { getProfileByUsername, MOCK_PROFILES } from "@/data/mock-profiles";

interface ProfilePageProps {
  params: Promise<{ username: string }>;
}

export function generateStaticParams() {
  return MOCK_PROFILES.map((profile) => ({ username: profile.username }));
}

export async function generateMetadata({
  params,
}: ProfilePageProps): Promise<Metadata> {
  const { username } = await params;
  const profile = getProfileByUsername(username);
  return {
    title: profile ? profile.displayName : "Perfil",
  };
}

export default async function ProfilePage({ params }: ProfilePageProps) {
  const { username } = await params;
  const profile = getProfileByUsername(username);

  if (!profile) {
    notFound();
  }

  const authorPosts = getPostsByAuthor(profile.username);

  return (
    <AppShell>
      <div className="space-y-8">
        {/* Cabecera del perfil */}
        <section className="rounded-[var(--cinara-radius-lg)] border border-[var(--cinara-border-subtle)] bg-[var(--cinara-bg-surface)] p-6 shadow-[var(--cinara-shadow-card)] sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <ProfileRolePill role={profile.role} />
                <span className="rounded-full border border-[var(--cinara-border-subtle)] bg-[var(--cinara-bg-elevated)] px-2.5 py-0.5 text-xs font-medium text-[var(--cinara-ink-muted)]">
                  {profile.isPrivate ? "Perfil privado" : "Perfil público"}
                </span>
              </div>

              <h1 className="font-editorial text-3xl font-semibold tracking-tight text-[var(--cinara-ink-primary)] sm:text-4xl">
                {profile.displayName}
              </h1>
              <p className="text-xs text-[var(--cinara-ink-muted)]">
                @{profile.username} · {profile.location} · Miembro desde {profile.memberSince}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-[var(--cinara-accent-secondary)]/35 bg-[var(--cinara-bg-elevated)] px-3.5 py-1.5 text-xs font-semibold text-[var(--cinara-accent-secondary)]">
                {profile.affinityPct}% afinidad audiovisual
              </span>
            </div>
          </div>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--cinara-ink-secondary)] sm:text-base">
            {profile.bio}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {profile.favoriteGenres.map((genre) => (
              <span
                key={genre}
                className="rounded-full border border-[var(--cinara-border-subtle)] bg-[var(--cinara-bg-elevated)] px-3 py-1 text-xs font-medium text-[var(--cinara-ink-secondary)]"
              >
                {genre}
              </span>
            ))}
          </div>

          <dl className="mt-5 grid gap-3 border-t border-[var(--cinara-border-subtle)] pt-4 text-xs sm:grid-cols-3">
            <div>
              <dt className="text-[var(--cinara-ink-muted)]">Privacidad de biblioteca</dt>
              <dd className="mt-0.5 font-semibold text-[var(--cinara-ink-primary)]">
                {profile.privacySettings.library}
              </dd>
            </div>
            <div>
              <dt className="text-[var(--cinara-ink-muted)]">Privacidad de estadísticas</dt>
              <dd className="mt-0.5 font-semibold text-[var(--cinara-ink-primary)]">
                {profile.privacySettings.stats}
              </dd>
            </div>
            <div>
              <dt className="text-[var(--cinara-ink-muted)]">Privacidad de actividad</dt>
              <dd className="mt-0.5 font-semibold text-[var(--cinara-ink-primary)]">
                {profile.privacySettings.activity}
              </dd>
            </div>
          </dl>
        </section>

        {profile.isPrivate ? (
          <StateNotice
            variant="info"
            title="Este perfil es privado"
            description="En CINARA los perfiles privados requieren solicitud y aprobación antes de mostrar su biblioteca y actividad completa."
            actionHref="/perfil/clara-mendoza"
            actionLabel="Ver perfil público de ejemplo"
          />
        ) : (
          <>
            {/* Estadísticas personales de muestra */}
            <section aria-labelledby="perfil-estadisticas">
              <h2
                id="perfil-estadisticas"
                className="font-editorial mb-3 text-2xl font-semibold text-[var(--cinara-ink-primary)]"
              >
                Resumen del archivo personal
              </h2>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-[var(--cinara-radius-md)] border border-[var(--cinara-border-subtle)] bg-[var(--cinara-bg-elevated)] p-4">
                  <p className="text-xs text-[var(--cinara-ink-muted)] uppercase">
                    Títulos vistos
                  </p>
                  <p className="font-editorial mt-1 text-3xl font-semibold text-[var(--cinara-ink-primary)]">
                    {profile.stats.titlesWatched}
                  </p>
                </div>
                <div className="rounded-[var(--cinara-radius-md)] border border-[var(--cinara-border-subtle)] bg-[var(--cinara-bg-elevated)] p-4">
                  <p className="text-xs text-[var(--cinara-ink-muted)] uppercase">
                    Horas registradas
                  </p>
                  <p className="font-editorial mt-1 text-3xl font-semibold text-[var(--cinara-ink-primary)]">
                    {profile.stats.hoursLogged}
                  </p>
                </div>
                <div className="rounded-[var(--cinara-radius-md)] border border-[var(--cinara-border-subtle)] bg-[var(--cinara-bg-elevated)] p-4">
                  <p className="text-xs text-[var(--cinara-ink-muted)] uppercase">
                    Reseñas y notas
                  </p>
                  <p className="font-editorial mt-1 text-3xl font-semibold text-[var(--cinara-ink-primary)]">
                    {profile.stats.reviewsCount}
                  </p>
                </div>
                <div className="rounded-[var(--cinara-radius-md)] border border-[var(--cinara-border-subtle)] bg-[var(--cinara-bg-elevated)] p-4">
                  <p className="text-xs text-[var(--cinara-ink-muted)] uppercase">
                    Dirección favorita
                  </p>
                  <p className="font-editorial mt-1 truncate text-xl font-semibold text-[var(--cinara-ink-primary)]">
                    {profile.stats.topCreator}
                  </p>
                </div>
              </div>
            </section>

            {/* Biblioteca por estados */}
            <section aria-labelledby="perfil-biblioteca">
              <h2
                id="perfil-biblioteca"
                className="font-editorial mb-3 text-2xl font-semibold text-[var(--cinara-ink-primary)]"
              >
                Biblioteca reciente
              </h2>
              <ul className="space-y-3">
                {profile.library.map((entry) => {
                  const title = getTitleBySlug(entry.titleSlug);
                  if (!title) return null;
                  return (
                    <li
                      key={entry.titleSlug}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--cinara-radius-md)] border border-[var(--cinara-border-subtle)] bg-[var(--cinara-bg-elevated)] p-4"
                    >
                      <div className="min-w-0">
                        <Link
                          href={`/titulo/${title.slug}`}
                          className="font-editorial text-xl font-semibold text-[var(--cinara-ink-primary)] underline-offset-4 hover:underline"
                        >
                          {title.title}
                        </Link>
                        <p className="mt-0.5 text-xs text-[var(--cinara-ink-muted)]">
                          {entry.progressLabel} · Actualizado {entry.updatedAt}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5">
                        {typeof entry.userRating === "number" ? (
                          <span className="rounded-full bg-[var(--cinara-bg-surface)] px-2.5 py-1 text-xs font-semibold text-[var(--cinara-ink-primary)]">
                            {entry.userRating.toFixed(1)} / 10
                          </span>
                        ) : null}
                        <LibraryStatusPill status={entry.status} />
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>
          </>
        )}

        {/* Publicaciones del usuario */}
        <section aria-labelledby="perfil-publicaciones">
          <h2
            id="perfil-publicaciones"
            className="font-editorial mb-3 text-2xl font-semibold text-[var(--cinara-ink-primary)]"
          >
            Publicaciones recientes
          </h2>
          {authorPosts.length === 0 ? (
            <StateNotice
              variant="empty"
              title="Sin publicaciones visibles"
              description="Este perfil todavía no tiene reseñas públicas mostradas en esta vista."
            />
          ) : (
            <div className="grid gap-5 md:grid-cols-2">
              {authorPosts.map((post) => (
                <FeedPostCard key={post.id} post={post} />
              ))}
            </div>
          )}
        </section>

        {/* Cambio rápido entre perfiles de demostración */}
        <section
          aria-label="Otros perfiles de demostración"
          className="rounded-[var(--cinara-radius-md)] border border-[var(--cinara-border-subtle)] bg-[var(--cinara-bg-surface)] p-4"
        >
          <p className="text-xs font-semibold tracking-[0.12em] text-[var(--cinara-ink-muted)] uppercase">
            Explorar otros perfiles de muestra
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {MOCK_PROFILES.map((item) => (
              <Link
                key={item.username}
                href={`/perfil/${item.username}`}
                className={`rounded-full border px-3 py-1 text-xs font-medium ${
                  item.username === profile.username
                    ? "border-[var(--cinara-accent-primary)] bg-[var(--cinara-accent-primary)] text-[var(--cinara-ink-on-accent)]"
                    : "border-[var(--cinara-border-default)] bg-[var(--cinara-bg-elevated)] text-[var(--cinara-ink-primary)] hover:bg-[var(--cinara-bg-subtle)]"
                }`}
              >
                {item.displayName}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </AppShell>
  );
}
