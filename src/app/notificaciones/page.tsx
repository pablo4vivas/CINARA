import type { Metadata } from "next";
import { ComingSoonView } from "@/components/layout/ComingSoonView";

export const metadata: Metadata = {
  title: "Notificaciones (Próximamente)",
};

export default function NotificacionesPage() {
  return (
    <ComingSoonView
      sectionTitle="Centro de notificaciones"
      plannedSprint="Sprint 4+"
      description="Aquí consultarás respuestas a tus reseñas, solicitudes de seguimiento en perfiles privados, avisos de comunidades y resolución de aportes al catálogo."
      highlights={[
        "Estado leído y pendiente con preferencias por categoría.",
        "Sin notificaciones invasivas ni alertas promocionales algorítmicas.",
      ]}
    />
  );
}
