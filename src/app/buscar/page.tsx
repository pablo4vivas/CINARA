import type { Metadata } from "next";
import { ComingSoonView } from "@/components/layout/ComingSoonView";

export const metadata: Metadata = {
  title: "Buscar (Próximamente)",
};

export default function BuscarPage() {
  return (
    <ComingSoonView
      sectionTitle="Buscar en el archivo"
      plannedSprint="Sprint 2"
      description="Aquí habilitará CINARA la búsqueda full-text sobre películas, series, anime, personas y colecciones usando PostgreSQL tsvector."
      highlights={[
        "Búsqueda por título original, localizado, dirección y géneros.",
        "Filtros combinables por formato, año y estado de catálogo.",
        "Búsqueda semántica por recuerdos y descripciones prevista para Etapa 2.",
      ]}
    />
  );
}
