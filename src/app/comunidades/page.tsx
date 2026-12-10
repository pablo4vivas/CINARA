import type { Metadata } from "next";
import { ComingSoonView } from "@/components/layout/ComingSoonView";

export const metadata: Metadata = {
  title: "Comunidades (Próximamente)",
};

export default function ComunidadesPage() {
  return (
    <ComingSoonView
      sectionTitle="Comunidades"
      plannedSprint="Sprint 5"
      description="Este espacio reunirá comunidades públicas y privadas creadas por personas registradas para debatir estrenos, ciclos temáticos y colecciones colaborativas."
      highlights={[
        "Comunidades públicas de acceso abierto y privadas con solicitud y aprobación.",
        "Roles de creador, administración, moderación y membresía.",
        "Publicaciones, debates con etiquetas de spoiler y controles anti-spam.",
      ]}
    />
  );
}
