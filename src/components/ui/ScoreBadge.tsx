interface ScoreBadgeProps {
  communityScore: number;
  communityVotes: number;
  recommendationPct: number;
  criticsScore: number | null;
  criticsVotes: number;
  compact?: boolean;
}

const SMALL_SAMPLE_THRESHOLD = 30;

export function ScoreBadge({
  communityScore,
  communityVotes,
  recommendationPct,
  criticsScore,
  criticsVotes,
  compact = false,
}: ScoreBadgeProps) {
  const isSmallSample = communityVotes < SMALL_SAMPLE_THRESHOLD;

  if (compact) {
    return (
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="inline-flex items-baseline gap-1.5 rounded-full border border-[var(--cinara-border-subtle)] bg-[var(--cinara-bg-surface)] px-2.5 py-1 font-semibold text-[var(--cinara-ink-primary)]">
          <span>{communityScore.toFixed(1)}</span>
          <span className="text-[11px] font-normal text-[var(--cinara-ink-muted)]">
            Comunidad ({communityVotes})
          </span>
        </span>
        {criticsScore !== null ? (
          <span className="inline-flex items-baseline gap-1 rounded-full border border-[var(--cinara-border-subtle)] bg-[var(--cinara-bg-elevated)] px-2.5 py-1 text-[var(--cinara-ink-secondary)]">
            <strong className="font-semibold">{criticsScore.toFixed(1)}</strong>
            <span className="text-[11px] text-[var(--cinara-ink-muted)]">Crítica</span>
          </span>
        ) : null}
      </div>
    );
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <div className="rounded-[var(--cinara-radius-md)] border border-[var(--cinara-border-subtle)] bg-[var(--cinara-bg-surface)] p-4">
        <div className="flex items-baseline justify-between gap-2">
          <p className="text-xs font-semibold tracking-[0.12em] text-[var(--cinara-ink-muted)] uppercase">
            Community Score
          </p>
          <span className="text-xs font-medium text-[var(--cinara-accent-secondary)]">
            {recommendationPct}% la recomienda
          </span>
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="font-editorial text-3xl font-semibold text-[var(--cinara-ink-primary)]">
            {communityScore.toFixed(1)}
          </span>
          <span className="text-xs text-[var(--cinara-ink-muted)]">
            / 10 · {communityVotes} votos
          </span>
        </div>
        {isSmallSample ? (
          <p className="mt-2 text-xs text-[var(--cinara-status-warning)]">
            Muestra en formación (&lt; {SMALL_SAMPLE_THRESHOLD} votos): la media aún puede variar.
          </p>
        ) : (
          <p className="mt-2 text-xs text-[var(--cinara-ink-secondary)]">
            Indicador popular principal (1 voto por cuenta).
          </p>
        )}
      </div>

      <div className="rounded-[var(--cinara-radius-md)] border border-[var(--cinara-border-subtle)] bg-[var(--cinara-bg-elevated)] p-4">
        <p className="text-xs font-semibold tracking-[0.12em] text-[var(--cinara-ink-muted)] uppercase">
          Critics Score (independiente)
        </p>
        {criticsScore !== null ? (
          <>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="font-editorial text-3xl font-semibold text-[var(--cinara-ink-primary)]">
                {criticsScore.toFixed(1)}
              </span>
              <span className="text-xs text-[var(--cinara-ink-muted)]">
                / 10 · {criticsVotes} críticas verificadas
              </span>
            </div>
            <p className="mt-2 text-xs text-[var(--cinara-ink-secondary)]">
              Nunca altera el Community Score ni los rankings populares.
            </p>
          </>
        ) : (
          <p className="mt-2 text-sm text-[var(--cinara-ink-secondary)]">
            Aún sin umbral mínimo de críticos verificados ({criticsVotes} registradas).
          </p>
        )}
      </div>
    </div>
  );
}
