"use client";

import { useState } from "react";
import { LIBRARY_STATUS_META } from "@/lib/labels";
import type { LibraryStatus } from "@/types/cinara";

interface TitleDemoActionsProps {
  titleName: string;
  initialStatus?: LibraryStatus;
}

const ORDERED_STATUSES: LibraryStatus[] = [
  "por_ver",
  "viendo",
  "visto",
  "en_pausa",
  "abandonado",
];

const RATING_STEPS = Array.from({ length: 19 }, (_, idx) => 1 + idx * 0.5);

export function TitleDemoActions({
  titleName,
  initialStatus = "por_ver",
}: TitleDemoActionsProps) {
  const [status, setStatus] = useState<LibraryStatus>(initialStatus);
  const [rating, setRating] = useState<number>(8.5);
  const [recommends, setRecommends] = useState<boolean | null>(null);

  const canRate = status === "visto";

  return (
    <section
      aria-labelledby="biblioteca-demo-titulo"
      className="rounded-[var(--cinara-radius-lg)] border border-[var(--cinara-border-subtle)] bg-[var(--cinara-bg-elevated)] p-5 shadow-[var(--cinara-shadow-card)]"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2
          id="biblioteca-demo-titulo"
          className="font-editorial text-xl font-semibold text-[var(--cinara-ink-primary)]"
        >
          Tu biblioteca y valoración (demo)
        </h2>
        <span className="text-xs text-[var(--cinara-ink-muted)]">
          Estado local sin persistencia hasta Sprint 3
        </span>
      </div>

      <div className="mt-4">
        <p className="text-xs font-semibold tracking-[0.1em] text-[var(--cinara-ink-muted)] uppercase">
          Estado en biblioteca para {titleName}
        </p>
        <div
          role="group"
          aria-label="Estado en biblioteca"
          className="mt-2 flex flex-wrap gap-2"
        >
          {ORDERED_STATUSES.map((item) => {
            const active = status === item;
            return (
              <button
                key={item}
                type="button"
                aria-pressed={active}
                onClick={() => setStatus(item)}
                className={`min-h-10 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "border-[var(--cinara-accent-primary)] bg-[var(--cinara-accent-primary)] text-[var(--cinara-ink-on-accent)]"
                    : "border-[var(--cinara-border-default)] bg-[var(--cinara-bg-surface)] text-[var(--cinara-ink-secondary)] hover:bg-[var(--cinara-bg-subtle)]"
                }`}
              >
                {LIBRARY_STATUS_META[item].label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-5 rounded-[var(--cinara-radius-md)] border border-[var(--cinara-border-subtle)] bg-[var(--cinara-bg-surface)] p-4">
        {!canRate ? (
          <p className="text-sm text-[var(--cinara-ink-secondary)]">
            Marca este título como <strong>Visto</strong> para habilitar tu valoración de 1 a 10 (medios puntos) y la pregunta «¿La recomendarías?».
          </p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="demo-rating-select"
                className="block text-xs font-semibold tracking-[0.1em] text-[var(--cinara-ink-muted)] uppercase"
              >
                Tu puntuación (1 a 10)
              </label>
              <select
                id="demo-rating-select"
                value={rating}
                onChange={(event) => setRating(Number(event.target.value))}
                className="mt-1.5 w-full min-h-10 rounded-[var(--cinara-radius-sm)] border border-[var(--cinara-border-default)] bg-[var(--cinara-bg-elevated)] px-3 py-1.5 text-sm text-[var(--cinara-ink-primary)]"
              >
                {RATING_STEPS.map((step) => (
                  <option key={step} value={step}>
                    {step.toFixed(1).replace(".", ",")} / 10
                  </option>
                ))}
              </select>
            </div>

            <div>
              <p className="text-xs font-semibold tracking-[0.1em] text-[var(--cinara-ink-muted)] uppercase">
                ¿La recomendarías?
              </p>
              <div className="mt-1.5 flex gap-2">
                <button
                  type="button"
                  aria-pressed={recommends === true}
                  onClick={() => setRecommends(true)}
                  className={`min-h-10 flex-1 rounded-[var(--cinara-radius-sm)] border px-3 py-1.5 text-sm font-medium transition-colors ${
                    recommends === true
                      ? "border-[var(--cinara-accent-secondary)] bg-[var(--cinara-accent-secondary)] text-[var(--cinara-ink-on-accent)]"
                      : "border-[var(--cinara-border-default)] bg-[var(--cinara-bg-elevated)] text-[var(--cinara-ink-primary)] hover:bg-[var(--cinara-bg-subtle)]"
                  }`}
                >
                  Sí, la recomiendo
                </button>
                <button
                  type="button"
                  aria-pressed={recommends === false}
                  onClick={() => setRecommends(false)}
                  className={`min-h-10 flex-1 rounded-[var(--cinara-radius-sm)] border px-3 py-1.5 text-sm font-medium transition-colors ${
                    recommends === false
                      ? "border-[var(--cinara-accent-primary)] bg-[var(--cinara-accent-primary)] text-[var(--cinara-ink-on-accent)]"
                      : "border-[var(--cinara-border-default)] bg-[var(--cinara-bg-elevated)] text-[var(--cinara-ink-primary)] hover:bg-[var(--cinara-bg-subtle)]"
                  }`}
                >
                  No por ahora
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
