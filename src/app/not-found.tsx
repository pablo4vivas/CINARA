import { AppShell } from "@/components/layout/AppShell";
import { StateNotice } from "@/components/ui/StateNotice";

export default function NotFoundPage() {
  return (
    <AppShell>
      <StateNotice
        variant="empty"
        title="Archivo no encontrado"
        description="La ruta o ficha que buscas no existe en este prototipo de Sprint 0."
        actionHref="/explorar"
        actionLabel="Explorar catálogo"
      />
    </AppShell>
  );
}
