import { AppShell } from "@/components/layout/AppShell";
import { StateNotice } from "@/components/ui/StateNotice";

export default function Loading() {
  return (
    <AppShell>
      <div className="space-y-4">
        <StateNotice
          variant="loading"
          title="Preparando el archivo audiovisual"
          description="Estamos cargando la vista solicitada y sus fichas curadas."
        />
        <div
          aria-hidden="true"
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-44 animate-pulse rounded-[var(--cinara-radius-lg)] border border-[var(--cinara-border-subtle)] bg-[var(--cinara-bg-surface)]"
            />
          ))}
        </div>
      </div>
    </AppShell>
  );
}
