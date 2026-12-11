"use client";
import Link from "next/link";
import { useState } from "react";
import { StateNotice } from "@/components/ui/StateNotice";
import { LibraryStatusPill } from "@/components/ui/StatusPill";
import { LIBRARY_STATUS_META } from "@/lib/labels";
import type { LibraryStatus } from "@/types/cinara";

export interface ResolvedLibraryItem {
  titleSlug: string;
  titleName: string;
  status: LibraryStatus;
  userRating?: number;
  progressLabel: string;
  updatedAt?: string;
}
const TABS: Array<{ id: "todos" | LibraryStatus; label: string }> = [
  { id: "todos", label: "Todos" }, { id: "visto", label: LIBRARY_STATUS_META.visto.label },
  { id: "viendo", label: LIBRARY_STATUS_META.viendo.label }, { id: "por_ver", label: LIBRARY_STATUS_META.por_ver.label },
  { id: "en_pausa", label: LIBRARY_STATUS_META.en_pausa.label }, { id: "abandonado", label: LIBRARY_STATUS_META.abandonado.label },
];
export function ProfileLibrarySection({ items }: { items: ResolvedLibraryItem[] }) {
  const [filter, setFilter] = useState<"todos" | LibraryStatus>("todos");
  const filtered = filter === "todos" ? items : items.filter((i) => i.status === filter);
  if (items.length === 0) {
    return <StateNotice variant="empty" title="Tu archivo está listo para estrenarse" description="Explora el catálogo y marca tus primeras películas, series o anime como Visto o Viendo." actionHref="/explorar" actionLabel="Explorar catálogo" />;
  }
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filtrar biblioteca por estado">
        {TABS.map((t) => {
          const count = t.id === "todos" ? items.length : items.filter((i) => i.status === t.id).length;
          const active = filter === t.id;
          return (
            <button key={t.id} type="button" role="tab" aria-selected={active} onClick={() => setFilter(t.id)} className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${active ? "border-[var(--cinara-accent-primary)] bg-[var(--cinara-accent-primary)] text-[var(--cinara-ink-on-accent)]" : "border-[var(--cinara-border-default)] bg-[var(--cinara-bg-elevated)] text-[var(--cinara-ink-secondary)] hover:text-[var(--cinara-ink-primary)]"}`}>
              {t.label} ({count})
            </button>
          );
        })}
      </div>
      {filtered.length === 0 ? (
        <StateNotice variant="empty" title="Sin títulos en este estado" description="No tienes obras registradas bajo esta categoría todavía." />
      ) : (
        <ul className="space-y-3">
          {filtered.map((entry) => (
            <li key={entry.titleSlug} className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--cinara-radius-md)] border border-[var(--cinara-border-subtle)] bg-[var(--cinara-bg-elevated)] p-4">
              <div className="min-w-0">
                <Link href={`/titulo/${entry.titleSlug}`} className="font-editorial text-xl font-semibold text-[var(--cinara-ink-primary)] underline-offset-4 hover:underline">{entry.titleName}</Link>
                <p className="mt-0.5 text-xs text-[var(--cinara-ink-muted)]">{entry.progressLabel}{entry.updatedAt ? ` · Actualizado ${entry.updatedAt}` : ""}</p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                {typeof entry.userRating === "number" ? <span className="rounded-full bg-[var(--cinara-bg-surface)] px-2.5 py-1 text-xs font-semibold text-[var(--cinara-ink-primary)]">{entry.userRating.toFixed(1)} / 10</span> : null}
                <LibraryStatusPill status={entry.status} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
