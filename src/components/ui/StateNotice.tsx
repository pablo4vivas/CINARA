import Link from "next/link";

interface StateNoticeProps {
  variant: "empty" | "loading" | "error" | "info";
  title: string;
  description: string;
  actionHref?: string;
  actionLabel?: string;
  onRetry?: () => void;
  retryLabel?: string;
}

const VARIANT_CLASSES: Record<StateNoticeProps["variant"], string> = {
  empty:
    "border-[var(--cinara-border-subtle)] bg-[var(--cinara-bg-surface)] text-[var(--cinara-ink-primary)]",
  loading:
    "border-[var(--cinara-border-subtle)] bg-[var(--cinara-bg-elevated)] text-[var(--cinara-ink-primary)]",
  error:
    "border-[var(--cinara-status-danger)]/35 bg-[var(--cinara-status-danger-bg)] text-[var(--cinara-ink-primary)]",
  info:
    "border-[var(--cinara-border-default)] bg-[var(--cinara-bg-elevated)] text-[var(--cinara-ink-primary)]",
};

export function StateNotice({
  variant,
  title,
  description,
  actionHref,
  actionLabel,
  onRetry,
  retryLabel = "Reintentar",
}: StateNoticeProps) {
  const role = variant === "error" ? "alert" : "status";

  return (
    <section
      role={role}
      aria-live={variant === "error" ? "assertive" : "polite"}
      className={`rounded-[var(--cinara-radius-lg)] border p-6 shadow-[var(--cinara-shadow-card)] ${VARIANT_CLASSES[variant]}`}
    >
      {variant === "loading" ? (
        <div className="mb-3 flex items-center gap-2 text-xs font-medium text-[var(--cinara-ink-muted)]">
          <span
            aria-hidden="true"
            className="inline-block h-2.5 w-2.5 animate-pulse rounded-full bg-[var(--cinara-accent-primary)]"
          />
          <span>Cargando archivo…</span>
        </div>
      ) : null}

      <h2 className="font-editorial text-xl font-semibold text-[var(--cinara-ink-primary)]">
        {title}
      </h2>
      <p className="mt-2 max-w-2xl text-sm text-[var(--cinara-ink-secondary)]">
        {description}
      </p>

      {actionHref && actionLabel ? (
        <div className="mt-4">
          <Link
            href={actionHref}
            className="inline-flex min-h-11 items-center rounded-[var(--cinara-radius-md)] bg-[var(--cinara-accent-primary)] px-4 py-2 text-sm font-medium text-[var(--cinara-ink-on-accent)] transition-colors hover:bg-[var(--cinara-accent-primary-hover)]"
          >
            {actionLabel}
          </Link>
        </div>
      ) : null}

      {onRetry ? (
        <div className="mt-4">
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex min-h-11 items-center rounded-[var(--cinara-radius-md)] border border-[var(--cinara-border-strong)] bg-[var(--cinara-bg-elevated)] px-4 py-2 text-sm font-medium text-[var(--cinara-ink-primary)] transition-colors hover:bg-[var(--cinara-bg-subtle)]"
          >
            {retryLabel}
          </button>
        </div>
      ) : null}
    </section>
  );
}
