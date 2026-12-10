import Link from "next/link";
import { TITLE_KIND_LABELS } from "@/lib/labels";
import type { TitleItem } from "@/types/cinara";
import { GenerativeCover } from "./GenerativeCover";
import { ScoreBadge } from "./ScoreBadge";

interface TitleCardProps {
  title: TitleItem;
}

export function TitleCard({ title }: TitleCardProps) {
  return (
    <article className="group flex flex-col gap-4 rounded-[var(--cinara-radius-lg)] border border-[var(--cinara-border-subtle)] bg-[var(--cinara-bg-elevated)] p-4 shadow-[var(--cinara-shadow-card)] transition-colors hover:border-[var(--cinara-border-strong)]">
      <div className="grid grid-cols-[104px_1fr] gap-4 sm:grid-cols-[118px_1fr]">
        <Link
          href={`/titulo/${title.slug}`}
          tabIndex={-1}
          aria-hidden="true"
          className="block"
        >
          <GenerativeCover
            title={title.title}
            year={title.year}
            creatorOrDirector={title.creatorOrDirector}
            kind={title.kind}
            paletteKey={title.paletteKey}
            primaryGenre={title.genres[0]}
            size="sm"
            decorative
          />
        </Link>

        <div className="flex min-w-0 flex-col justify-between gap-2">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--cinara-ink-muted)]">
              <span className="font-semibold uppercase tracking-[0.1em] text-[var(--cinara-accent-primary)]">
                {TITLE_KIND_LABELS[title.kind]}
              </span>
              <span aria-hidden="true">·</span>
              <span>{title.year}</span>
              <span aria-hidden="true">·</span>
              <span>{title.runtimeOrEpisodes}</span>
            </div>

            <h3 className="font-editorial mt-1 text-xl font-semibold leading-snug text-[var(--cinara-ink-primary)]">
              <Link
                href={`/titulo/${title.slug}`}
                className="underline-offset-4 hover:underline focus-visible:underline"
              >
                {title.title}
              </Link>
            </h3>

            <p className="mt-1 text-xs text-[var(--cinara-ink-secondary)]">
              {title.creatorOrDirector} · {title.country}
            </p>
          </div>

          <p className="line-clamp-2 text-sm text-[var(--cinara-ink-secondary)]">
            {title.synopsis}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--cinara-border-subtle)] pt-3">
        <ScoreBadge
          communityScore={title.communityScore}
          communityVotes={title.communityVotes}
          recommendationPct={title.recommendationPct}
          criticsScore={title.criticsScore}
          criticsVotes={title.criticsVotes}
          compact
        />
        <span className="text-xs text-[var(--cinara-ink-muted)]">
          {title.genres.slice(0, 2).join(" · ")}
        </span>
      </div>
    </article>
  );
}
