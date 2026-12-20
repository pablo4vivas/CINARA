import type { Metadata } from "next";
import Link from "next/link";
import { AppShell } from "@/components/layout/AppShell";

export const metadata: Metadata = {
  title: "Procedencia y licencias | CINARA",
  description:
    "Conocé cómo CINARA verifica los datos de películas, series y anime, las licencias de imagen y el uso de portadas editoriales originales.",
};

export default function LicenciasPage() {
  return (
    <AppShell>
      <div className="mx-auto max-w-3xl space-y-8">
        <header className="space-y-2">
          <p className="text-xs font-semibold tracking-wider text-[var(--cinara-accent-primary)] uppercase">
            Transparencia editorial
          </p>
          <h1 className="font-editorial text-3xl font-semibold text-[var(--cinara-ink-primary)] sm:text-4xl">
            Procedencia de datos y licencias
          </h1>
          <p className="text-sm text-[var(--cinara-ink-secondary)]">
            En CINARA cada ficha audiovisual mantiene trazabilidad sobre el origen de sus datos y los derechos de uso de sus imágenes.
          </p>
        </header>

        <section className="space-y-3 rounded-[var(--cinara-radius-lg)] border border-[var(--cinara-border-subtle)] bg-[var(--cinara-bg-elevated)] p-6 shadow-[var(--cinara-shadow-card)]">
          <h2 className="font-editorial text-xl font-semibold text-[var(--cinara-ink-primary)]">
            1. Metadatos y verificación
          </h2>
          <p className="text-sm leading-relaxed text-[var(--cinara-ink-secondary)]">
            La estructura del catálogo se apoya en fuentes abiertas (como Wikidata bajo licencia CC0) y revisión editorial propia. Cada título indica su estado de verificación: confirmado, pendiente de revisión o no disponible.
          </p>
        </section>

        <section className="space-y-3 rounded-[var(--cinara-radius-lg)] border border-[var(--cinara-border-subtle)] bg-[var(--cinara-bg-elevated)] p-6 shadow-[var(--cinara-shadow-card)]">
          <h2 className="font-editorial text-xl font-semibold text-[var(--cinara-ink-primary)]">
            2. Imágenes y portadas originales
          </h2>
          <p className="text-sm leading-relaxed text-[var(--cinara-ink-secondary)]">
            CINARA no publica imágenes de terceros sin licencia compatible o atribución verificada. Cuando una obra no cuenta todavía con material fotográfico autorizado (por ejemplo, de Wikimedia Commons), se genera una portada tipográfica original de la plataforma.
          </p>
        </section>

        <div>
          <Link
            href="/explorar"
            className="inline-flex min-h-11 items-center rounded-[var(--cinara-radius-md)] border border-[var(--cinara-border-strong)] bg-[var(--cinara-bg-surface)] px-4 py-2 text-sm font-medium text-[var(--cinara-ink-primary)] transition-colors hover:bg-[var(--cinara-bg-subtle)]"
          >
            Volver a Explorar
          </Link>
        </div>
      </div>
    </AppShell>
  );
}
