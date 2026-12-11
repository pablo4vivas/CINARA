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
    <article className="group relative flex flex-col gap-4 rounded-[var(--cinara-radius-lg)] border border-[var(--cinara-border-subtle)] bg-[var(--cinara-bg-elevated)]/85 p-4 backdrop-blur-md shadow-[var(--cinara-shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:shadow-[var(--cinara-shadow-elevated)]">
      <div className="grid grid-cols-[104px_1fr] gap-4 sm:grid-cols-[120px_1fr]">
        <Link
          href={`/titulo/${title.slug}`}
          tabIndex={-1}
          aria-hidden="true"
          className="block overflow-hidden rounded-[var(--cinara-radius-md)]"
        >
          <GenerativeCover posterUrl={title.posterUrl}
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
              <span className="font-bold uppercase tracking-[0.12em] text-[var(--cinara-accent-primary)]">
                {TITLE_KIND_LABELS[title.kind]}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-medium text-[var(--cinara-ink-secondary)]">{title.year}</span>
              <span aria-hidden="true">·</span>
              <span>{title.runtimeOrEpisodes}</span>
            </div>

            <h3 className="font-editorial mt-1.5 text-xl font-bold leading-snug text-[var(--cinara-ink-primary)] transition-colors group-hover:text-slate-200">
              <Link
                href={`/titulo/${title.slug}`}
                className="focus-visible:underline"
              >
                {title.title}
              </Link>
            </h3>

            <p className="mt-1 text-xs font-medium text-[var(--cinara-ink-secondary)]">
              {title.creatorOrDirector} · {title.country}
            </p>
          </div>

          <p className="line-clamp-2 text-sm leading-relaxed text-[var(--cinara-ink-secondary)]">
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
        <div className="flex flex-wrap gap-1.5">
          {title.genres.slice(0, 2).map((genre) => (
            <span
              key={genre}
              className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] font-medium text-[var(--cinara-ink-secondary)]"
            >
              {genre}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
