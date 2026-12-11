"use client";
import Link from "next/link";
import { LIBRARY_STATUS_META } from "@/lib/labels";
import { useLibraryEntry } from "@/lib/supabase/useLibraryEntry";
import type { LibraryStatus } from "@/types/cinara";

const STATUSES: LibraryStatus[] = ["por_ver", "viendo", "visto", "en_pausa", "abandonado"];
const RATINGS = Array.from({ length: 19 }, (_, idx) => 1 + idx * 0.5);

export function TitleDemoActions({ titleSlug, titleName, initialStatus = "por_ver" }: { titleSlug?: string; titleName: string; initialStatus?: LibraryStatus }) {
  const { status, rating, recommends, userId, syncState, save } = useLibraryEntry(titleSlug, initialStatus);
  return (
    <section aria-labelledby="biblioteca-demo-titulo" className="rounded-[var(--cinara-radius-lg)] border border-[var(--cinara-border-subtle)] bg-[var(--cinara-bg-elevated)] p-5 shadow-[var(--cinara-shadow-card)]">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="biblioteca-demo-titulo" className="font-editorial text-xl font-semibold text-[var(--cinara-ink-primary)]">Tu biblioteca y valoración</h2>
        {userId ? <span className="font-mono text-xs text-emerald-400">{syncState === "saving" ? "Guardando..." : syncState === "saved" ? "✓ Guardado en tu archivo" : syncState === "error" ? "Error al sincronizar" : "Sincronizado con tu cuenta"}</span> : <Link href="/acceso" className="text-xs font-semibold text-blue-400 underline-offset-4 hover:underline">Inicia sesión para guardar en tu perfil →</Link>}
      </div>
      <div className="mt-4">
        <p className="text-xs font-semibold tracking-[0.1em] text-[var(--cinara-ink-muted)] uppercase">Estado en biblioteca para {titleName}</p>
        <div role="group" aria-label="Estado en biblioteca" className="mt-2 flex flex-wrap gap-2">
          {STATUSES.map((item) => (<button key={item} type="button" aria-pressed={status === item} onClick={() => void save(item, rating, recommends)} className={`min-h-10 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${status === item ? "border-[var(--cinara-accent-primary)] bg-[var(--cinara-accent-primary)] text-[var(--cinara-ink-on-accent)]" : "border-[var(--cinara-border-default)] bg-[var(--cinara-bg-surface)] text-[var(--cinara-ink-secondary)] hover:bg-[var(--cinara-bg-subtle)]"}`}>{LIBRARY_STATUS_META[item].label}</button>))}
        </div>
      </div>
      <div className="mt-5 rounded-[var(--cinara-radius-md)] border border-[var(--cinara-border-subtle)] bg-[var(--cinara-bg-surface)] p-4">
        {status !== "visto" ? <p className="text-sm text-[var(--cinara-ink-secondary)]">Marca este título como <strong>Visto</strong> para habilitar tu valoración de 1 a 10 (medios puntos) y la pregunta «¿La recomendarías?».</p> : (
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="demo-rating-select" className="block text-xs font-semibold tracking-[0.1em] text-[var(--cinara-ink-muted)] uppercase">Tu puntuación (1 a 10)</label>
              <select id="demo-rating-select" value={rating} onChange={(e) => void save(status, Number(e.target.value), recommends)} className="mt-1.5 w-full min-h-10 rounded-[var(--cinara-radius-sm)] border border-[var(--cinara-border-default)] bg-[var(--cinara-bg-elevated)] px-3 py-1.5 text-sm text-[var(--cinara-ink-primary)]">{RATINGS.map((step) => (<option key={step} value={step}>{step.toFixed(1).replace(".", ",")} / 10</option>))}</select>
            </div>
            <div>
              <p className="text-xs font-semibold tracking-[0.1em] text-[var(--cinara-ink-muted)] uppercase">¿La recomendarías?</p>
              <div className="mt-1.5 flex gap-2">
                <button type="button" aria-pressed={recommends === true} onClick={() => void save(status, rating, true)} className={`min-h-10 flex-1 rounded-[var(--cinara-radius-sm)] border px-3 py-1.5 text-sm font-medium transition-colors ${recommends === true ? "border-[var(--cinara-accent-secondary)] bg-[var(--cinara-accent-secondary)] text-[var(--cinara-ink-on-accent)]" : "border-[var(--cinara-border-default)] bg-[var(--cinara-bg-elevated)] text-[var(--cinara-ink-primary)] hover:bg-[var(--cinara-bg-subtle)]"}`}>Sí, la recomiendo</button>
                <button type="button" aria-pressed={recommends === false} onClick={() => void save(status, rating, false)} className={`min-h-10 flex-1 rounded-[var(--cinara-radius-sm)] border px-3 py-1.5 text-sm font-medium transition-colors ${recommends === false ? "border-[var(--cinara-accent-primary)] bg-[var(--cinara-accent-primary)] text-[var(--cinara-ink-on-accent)]" : "border-[var(--cinara-border-default)] bg-[var(--cinara-bg-elevated)] text-[var(--cinara-ink-primary)] hover:bg-[var(--cinara-bg-subtle)]"}`}>No por ahora</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
