import Link from "next/link";
import { AppShell } from "./AppShell";

interface ComingSoonViewProps {
  sectionTitle: string;
  description: string;
  plannedSprint: string;
  highlights: string[];
}

export function ComingSoonView({
  sectionTitle,
  description,
  plannedSprint,
  highlights,
}: ComingSoonViewProps) {
  return (
    <AppShell>
      <div className="mx-auto max-w-3xl space-y-6 py-4">
        <section className="rounded-[var(--cinara-radius-lg)] border border-[var(--cinara-border-subtle)] bg-[var(--cinara-bg-elevated)] p-6 shadow-[var(--cinara-shadow-card)] sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-[var(--cinara-border-default)] bg-[var(--cinara-bg-surface)] px-3 py-1 text-xs font-semibold tracking-[0.12em] text-[var(--cinara-accent-primary)] uppercase">
              Próximamente · {plannedSprint}
            </span>
          </div>

          <h1 className="font-editorial mt-4 text-3xl font-semibold tracking-tight text-[var(--cinara-ink-primary)] sm:text-4xl">
            {sectionTitle}
          </h1>
          <p className="mt-3 text-base text-[var(--cinara-ink-secondary)]">
            {description}
          </p>

          <div className="mt-6 rounded-[var(--cinara-radius-md)] border border-[var(--cinara-border-subtle)] bg-[var(--cinara-bg-surface)] p-4">
            <h2 className="text-xs font-semibold tracking-[0.12em] text-[var(--cinara-ink-muted)] uppercase">
              Alcance previsto en el MVP
            </h2>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-[var(--cinara-ink-secondary)]">
              {highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/explorar"
              className="inline-flex min-h-11 items-center rounded-[var(--cinara-radius-md)] bg-[var(--cinara-accent-primary)] px-4 py-2 text-sm font-medium text-[var(--cinara-ink-on-accent)] transition-colors hover:bg-[var(--cinara-accent-primary-hover)]"
            >
              Ir a Explorar
            </Link>
            <Link
              href="/inicio"
              className="inline-flex min-h-11 items-center rounded-[var(--cinara-radius-md)] border border-[var(--cinara-border-strong)] bg-[var(--cinara-bg-elevated)] px-4 py-2 text-sm font-medium text-[var(--cinara-ink-primary)] transition-colors hover:bg-[var(--cinara-bg-subtle)]"
            >
              Volver a Para ti
            </Link>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
