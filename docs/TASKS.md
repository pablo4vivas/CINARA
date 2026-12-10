# Tareas del Proyecto — CINARA

Documento vivo de seguimiento por sprint y subfase. Ver [CONTEXT.md](file:///home/pablo4vivas/nombre-de-tu-proyecto/docs/CONTEXT.md) para el alcance completo.

---

## Sprint 0 — Base técnica y prototipo visual

### Subfase 0.1 — Base técnica, documentación y tokens de diseño
- [x] Crear `docs/CONTEXT.md`
- [x] Inicializar repositorio Git (`main`) y `.gitignore`
- [x] Inicializar proyecto Next.js (App Router) + TypeScript + Tailwind CSS + ESLint
- [x] Configurar `tsconfig.json` estricto y script `typecheck` (`tsc --noEmit`)
- [x] Configurar Vitest + React Testing Library (`vitest.config.ts`, `vitest.setup.ts`)
- [x] Crear `README.md`, `docs/DECISIONS.md` y `docs/TASKS.md`
- [x] Definir tokens de diseño CINARA (tema claro marfil/beige/arena/marrones suaves, tipografía `Newsreader` + `Plus Jakarta Sans`, estados WCAG 2.2 AA)
- [x] Verificar `npm run lint`, `npm run typecheck` y `npm run test` en Subfase 0.1

### Subfase 0.2 — Modelo de dominio, mocks originales y componentes base
- [x] Definir tipos TypeScript del prototipo (`src/types/cinara.ts`)
- [x] Crear catálogo ficticio original (películas, series, anime), feed social y perfiles
- [x] Construir `GenerativeCover` (portada tipográfica generativa SVG/CSS)
- [x] Construir componentes UI accesibles (`ScoreBadge`, `StatusPill`, `StateNotice`, `TitleCard`)
- [x] Construir `AppShell`, navegación fija de escritorio, barra móvil inferior y rutas controladas «Próximamente» (`/comunidades`, `/buscar`, `/notificaciones`)
- [x] Implementar `loading.tsx`, `error.tsx` y `not-found.tsx`
- [x] Verificar `npm run lint`, `npm run typecheck` y `npm run test` en Subfase 0.2

### Subfase 0.3 — Cinco pantallas navegables y verificación final de Sprint 0
- [x] Portada pública (`/`)
- [x] Inicio autenticado demo (`/inicio`)
- [x] Explorar (`/explorar`) con filtros básicos, filtros avanzados desplegables y estado vacío
- [x] Ficha audiovisual (`/titulo/[slug]`)
- [x] Perfil de usuario (`/perfil/[username]`)
- [x] Pruebas unitarias y de componentes con Vitest + React Testing Library
- [x] Verificación final: `npm run lint`, `npm run typecheck`, `npm run test` y `npm run build`

---

## Próximos Sprints (resumen)
- **Sprint 1 — Identidad:** Supabase Auth (email + Google), esquema inicial, RLS y pruebas de permisos.
- **Sprint 2 — Catálogo:** Modelo de títulos, semilla curada, flujo «Sugerir título nuevo», búsqueda full-text y fichas.
- **Sprint 3 — Biblioteca y ratings:** Cinco estados, escala 1–10 con medios puntos, recomendación y Community Score.
- **Sprint 4 — Social:** Feed Para ti, publicaciones, comentarios, reacciones, guardados, follows y reportes.
- **Sprint 5 — Comunidades:** Comunidades públicas/privadas, roles y moderación básica.
- **Sprint 6 — Explorar y Admin básico:** Colecciones, tendencias, filtros y panel de moderación/aprobación.
- **Sprint 7 — Calidad y beta:** E2E Playwright, auditoría WCAG 2.2 AA, seguridad, rendimiento y despliegue en Vercel.
