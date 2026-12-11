"use client";

import Link from "next/link";
import { useState } from "react";
import { GenerativeCover } from "@/components/ui/GenerativeCover";
import { ProfileRolePill } from "@/components/ui/StatusPill";
import { getTitleBySlug } from "@/data/mock-catalog";
import { REACTION_META, TITLE_KIND_LABELS } from "@/lib/labels";
import type { FeedPost, ReactionKind } from "@/types/cinara";

const POST_TYPE_LABELS: Record<FeedPost["postType"], string> = {
  resena: "Reseña",
  opinion: "Opinión",
  debate: "Debate",
  lista: "Lista",
};

interface FeedPostCardProps {
  post: FeedPost;
  hideTitleLink?: boolean;
}

export function FeedPostCard({
  post,
  hideTitleLink = false,
}: FeedPostCardProps) {
  const [spoilerVisible, setSpoilerVisible] = useState(false);
  const [selectedReaction, setSelectedReaction] = useState<ReactionKind | null>(
    null,
  );
  const [saved, setSaved] = useState(false);

  const reactionKeys = Object.keys(REACTION_META) as ReactionKind[];
  const linkedTitle = getTitleBySlug(post.titleSlug);

  return (
    <article className="rounded-[var(--cinara-radius-lg)] border border-[var(--cinara-border-subtle)] bg-[var(--cinara-bg-elevated)] p-5 shadow-[var(--cinara-shadow-card)]">
      <div className={linkedTitle && !hideTitleLink ? "grid gap-4 sm:grid-cols-[96px_1fr]" : ""}>
        {linkedTitle && !hideTitleLink ? (
          <Link
            href={`/titulo/${linkedTitle.slug}`}
            tabIndex={-1}
            aria-hidden="true"
            className="hidden sm:block overflow-hidden rounded-[var(--cinara-radius-md)]"
          >
            <GenerativeCover
              posterUrl={linkedTitle.posterUrl}
              title={linkedTitle.title}
              year={linkedTitle.year}
              creatorOrDirector={linkedTitle.creatorOrDirector}
              kind={linkedTitle.kind}
              paletteKey={linkedTitle.paletteKey}
              primaryGenre={linkedTitle.genres[0]}
              size="sm"
              decorative
            />
          </Link>
        ) : null}

        <div className="min-w-0">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <Link
                href={`/perfil/${post.authorUsername}`}
                className="text-sm font-semibold text-[var(--cinara-ink-primary)] underline-offset-4 hover:underline"
              >
                {post.authorName}
              </Link>
              <ProfileRolePill role={post.authorRole} />
              <span className="text-xs text-[var(--cinara-ink-muted)]">
                · {post.createdAtLabel}
              </span>
            </div>

            <span className="rounded-full border border-[var(--cinara-border-subtle)] bg-[var(--cinara-bg-surface)] px-2.5 py-0.5 text-xs font-medium text-[var(--cinara-ink-secondary)]">
              {POST_TYPE_LABELS[post.postType]}
            </span>
          </div>

          {!hideTitleLink ? (
            <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-[var(--cinara-ink-muted)]">
              <span>Sobre</span>
              <Link
                href={`/titulo/${post.titleSlug}`}
                className="font-semibold text-[var(--cinara-accent-primary)] underline-offset-4 hover:underline"
              >
                {post.titleName}
              </Link>
              <span>({TITLE_KIND_LABELS[post.titleKind]})</span>
              {post.communityName ? (
                <>
                  <span aria-hidden="true">·</span>
                  <span>en {post.communityName}</span>
                </>
              ) : null}
            </div>
          ) : null}

          <h3 className="font-editorial mt-3 text-xl font-semibold leading-snug text-[var(--cinara-ink-primary)]">
            {post.headline}
          </h3>

          {typeof post.rating === "number" ? (
            <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-[var(--cinara-radius-sm)] bg-[var(--cinara-bg-surface)] px-2 py-1 font-semibold text-[var(--cinara-ink-primary)]">
                Nota: {post.rating.toFixed(1)} / 10
              </span>
              {typeof post.recommends === "boolean" ? (
                <span className="text-[var(--cinara-accent-secondary)] font-medium">
                  {post.recommends ? "La recomienda" : "No la recomienda"}
                </span>
              ) : null}
            </div>
          ) : null}

          {post.hasSpoiler && !spoilerVisible ? (
            <div className="mt-3 rounded-[var(--cinara-radius-md)] border border-[var(--cinara-status-warning)]/35 bg-[var(--cinara-status-warning-bg)] p-3.5">
              <p className="text-xs font-semibold text-[var(--cinara-status-warning)]">
                Contiene posibles spoilers de la trama
              </p>
              <button
                type="button"
                aria-expanded={spoilerVisible}
                onClick={() => setSpoilerVisible(true)}
                className="mt-2 inline-flex min-h-9 items-center rounded-[var(--cinara-radius-sm)] border border-[var(--cinara-border-strong)] bg-[var(--cinara-bg-elevated)] px-3 py-1 text-xs font-medium text-[var(--cinara-ink-primary)] hover:bg-[var(--cinara-bg-subtle)]"
              >
                Mostrar contenido con spoiler
              </button>
            </div>
          ) : (
            <div className="mt-3 space-y-2">
              <p className="text-sm leading-relaxed text-[var(--cinara-ink-secondary)]">
                {post.excerpt}
              </p>
              {post.hasSpoiler ? (
                <button
                  type="button"
                  aria-expanded={spoilerVisible}
                  onClick={() => setSpoilerVisible(false)}
                  className="text-xs font-medium text-[var(--cinara-ink-muted)] underline underline-offset-4 hover:text-[var(--cinara-ink-primary)]"
                >
                  Ocultar spoiler
                </button>
              ) : null}
            </div>
          )}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--cinara-border-subtle)] pt-3">
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Reacciones">
          {reactionKeys.map((key) => {
            const meta = REACTION_META[key];
            const baseCount = post.reactions[key] ?? 0;
            const active = selectedReaction === key;
            const count = baseCount + (active ? 1 : 0);

            if (baseCount === 0 && !active && key !== "me_gusta" && key !== "me_encanta") {
              return null;
            }

            return (
              <button
                key={key}
                type="button"
                aria-pressed={active}
                title={meta.label}
                onClick={() =>
                  setSelectedReaction((prev) => (prev === key ? null : key))
                }
                className={`inline-flex min-h-9 items-center gap-1 rounded-full border px-2.5 py-1 text-xs transition-colors ${
                  active
                    ? "border-[var(--cinara-accent-primary)] bg-[var(--cinara-bg-subtle)] font-semibold text-[var(--cinara-ink-primary)]"
                    : "border-[var(--cinara-border-subtle)] bg-[var(--cinara-bg-surface)] text-[var(--cinara-ink-secondary)] hover:bg-[var(--cinara-bg-subtle)]"
                }`}
              >
                <span aria-hidden="true">{meta.emoji}</span>
                <span className="sr-only">{meta.label}</span>
                <span>{count}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3 text-xs text-[var(--cinara-ink-muted)]">
          <span>{post.commentsCount} comentarios</span>
          <button
            type="button"
            aria-pressed={saved}
            onClick={() => setSaved((prev) => !prev)}
            className={`min-h-9 rounded-[var(--cinara-radius-sm)] px-2.5 py-1 font-medium transition-colors ${
              saved
                ? "bg-[var(--cinara-bg-subtle)] text-[var(--cinara-accent-primary)]"
                : "text-[var(--cinara-ink-secondary)] hover:bg-[var(--cinara-bg-surface)]"
            }`}
          >
            {saved ? "Guardada" : "Guardar"}
          </button>
        </div>
      </div>
    </article>
  );
}
