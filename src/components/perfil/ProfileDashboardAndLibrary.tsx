"use client";
import Link from "next/link";
import { useState } from "react";
import { StateNotice } from "@/components/ui/StateNotice";
import { LibraryStatusPill } from "@/components/ui/StatusPill";
import { LIBRARY_STATUS_META } from "@/lib/labels";
import type { LibraryStatus } from "@/types/cinara";

export interface DashboardItem {
  titleSlug: string;
  titleName: string;
  director: string;
  runtimeMinutes: number;
  status: LibraryStatus;
  userRating?: number;
  progressLabel: string;
  updatedAt?: string;
}

type FilterMode = "todos" | LibraryStatus | "rated" | "creator";

const TABS: Array<{ id: "todos" | LibraryStatus; label: string }> = [
  { id: "todos", label: "Todos" }, { id: "visto", label: LIBRARY_STATUS_META.visto.label },
  { id: "viendo", label: LIBRARY_STATUS_META.viendo.label }, { id: "por_ver", label: LIBRARY_STATUS_META.por_ver.label },
  { id: "en_pausa", label: LIBRARY_STATUS_META.en_pausa.label }, { id: "abandonado", label: LIBRARY_STATUS_META.abandonado.label },
];
export function ProfileDashboardAndLibrary({ items, stats }: { items: DashboardItem[]; stats: { titlesWatched: number; hoursLogged: number; reviewsCount: number; topCreator: string } }) {
  const [mode, setMode] = useState<FilterMode>("todos");

  const filtered = items.filter((i) => {
    if (mode === "todos") return true;
    if (mode === "rated") return typeof i.userRating === "number";
    if (mode === "creator") return i.director === stats.topCreator;
    return i.status === mode;
  });

  function selectCard(next: FilterMode, scrollId?: string) {
    setMode((prev) => (prev === next ? "todos" : next));
    if (scrollId) document.getElementById(scrollId)?.scrollIntoView({ behavior: "smooth" });
  }

  const cards: Array<{ id: FilterMode; label: string; value: string | number; hint: string; scroll?: string }> = [
    { id: "visto", label: "Títulos vistos", value: stats.titlesWatched, hint: "Toca para ver tus obras vistas", scroll: "perfil-biblioteca" },
    { id: "viendo", label: "Horas registradas", value: stats.hoursLogged, hint: "Toca para filtrar en curso", scroll: "perfil-biblioteca" },
    { id: "rated", label: "Reseñas y notas", value: stats.reviewsCount, hint: "Toca para ver obras puntuadas", scroll: "perfil-publicaciones" },
    { id: "creator", label: "Dirección favorita", value: stats.topCreator, hint: "Toca para ver sus obras", scroll: "perfil-biblioteca" },
  ];

  return (
    <>
      <section aria-labelledby="perfil-estadisticas">
        <h2 id="perfil-estadisticas" className="font-editorial mb-3 text-2xl font-semibold text-[var(--cinara-ink-primary)]">Resumen del archivo personal</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c) => {
            const active = mode === c.id;
            return (
              <button key={c.id} type="button" onClick={() => selectCard(c.id, c.scroll)} className={`group text-left rounded-[var(--cinara-radius-md)] border p-4 transition-all ${active ? "border-[var(--cinara-accent-primary)] bg-[var(--cinara-accent-primary)]/15 ring-1 ring-[var(--cinara-accent-primary)]" : "border-[var(--cinara-border-subtle)] bg-[var(--cinara-bg-elevated)] hover:border-[var(--cinara-accent-primary)]/60"}`}>
                <p className="text-xs text-[var(--cinara-ink-muted)] uppercase">{c.label}</p>
                <p className="font-editorial mt-1 truncate text-2xl font-semibold text-[var(--cinara-ink-primary)]">{c.value}</p>
                <div aria-hidden="true" className="mt-3 flex h-5 items-end gap-1 opacity-80">
                  {[38, 65, 48, 85, 62, 100, 74].map((h, idx) => (
                    <span key={idx} style={{ height: h + "%" }} className="w-1.5 rounded-full bg-gradient-to-t from-indigo-500 to-sky-400" />
                  ))}
                </div>
                <p className="mt-2 text-[11px] text-sky-300 opacity-90 group-hover:opacity-100">{active ? "Mostrando filtro activo · Toca para limpiar" : c.hint}</p>
              </button>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="perfil-biblioteca">
        <h2 id="perfil-biblioteca" className="font-editorial mb-3 text-2xl font-semibold text-[var(--cinara-ink-primary)]">Biblioteca reciente</h2>
        {items.length === 0 ? (
          <StateNotice variant="empty" title="Tu archivo está listo para estrenarse" description="Explora el catálogo y marca tus primeras películas, series o anime como Visto o Viendo." actionHref="/explorar" actionLabel="Explorar catálogo" />
        ) : (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filtrar biblioteca por estado">
              {TABS.map((t) => {
                const count = t.id === "todos" ? items.length : items.filter((i) => i.status === t.id).length;
                const active = mode === t.id;
                return (
                  <button key={t.id} type="button" role="tab" aria-selected={active} onClick={() => setMode(t.id)} className={`rounded-full border px-3 py-1.5 text-xs font-medium ${active ? "border-[var(--cinara-accent-primary)] bg-[var(--cinara-accent-primary)] text-[var(--cinara-ink-on-accent)]" : "border-[var(--cinara-border-default)] bg-[var(--cinara-bg-elevated)] text-[var(--cinara-ink-secondary)] hover:text-[var(--cinara-ink-primary)]"}`}>
                    {t.label} ({count})
                  </button>
                );
              })}
            </div>
            {filtered.length === 0 ? (
              <StateNotice variant="empty" title="Sin títulos en este filtro" description="Prueba otra categoría o limpia el filtro activo." />
            ) : (
              <ul className="space-y-3">
                {filtered.map((entry) => (
                  <li key={entry.titleSlug} className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--cinara-radius-md)] border border-[var(--cinara-border-subtle)] bg-[var(--cinara-bg-elevated)] p-4 transition-transform duration-200 hover:-translate-y-0.5 hover:border-[var(--cinara-border-strong)]">
                    <div className="min-w-0">
                      <Link href={`/titulo/${entry.titleSlug}`} className="font-editorial text-xl font-semibold text-[var(--cinara-ink-primary)] underline-offset-4 hover:underline">{entry.titleName}</Link>
                      <p className="mt-0.5 text-xs text-[var(--cinara-ink-muted)]">{entry.director} · {entry.progressLabel}{entry.updatedAt ? ` · Actualizado ${entry.updatedAt}` : ""}</p>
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
        )}
      </section>
    </>
  );
}
