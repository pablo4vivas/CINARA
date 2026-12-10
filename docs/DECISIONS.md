# Registro de Decisiones de Arquitectura y Producto — CINARA

Este documento registra las decisiones técnicas y de producto tomadas durante el desarrollo de **CINARA**, junto con su contexto, alternativas evaluadas y consecuencias.

---

## ADR-001: Gestor de paquetes (`npm`)
- **Fecha:** 2026-12-10
- **Estado:** Aprobada (Sprint 0)
- **Contexto:** Se requiere un gestor de paquetes determinista para inicializar Next.js, TypeScript, Tailwind CSS y Vitest en un entorno con Node `v20.19.2` y npm `9.2.0`.
- **Decisión:** Utilizar `npm` con `package-lock.json`.
- **Consecuencias:** Cero fricción de configuración inicial; es posible migrar a `pnpm` más adelante si crece el monorepo.

## ADR-002: Stack de frontend, estilos y pruebas para MVP ($0)
- **Fecha:** 2026-12-10
- **Estado:** Aprobada (Sprint 0)
- **Contexto:** El proyecto exige Next.js (App Router), React, TypeScript estricto, Tailwind CSS, Vitest + React Testing Library y Playwright (Etapa posterior del MVP), manteniendo presupuesto $0 USD y accesibilidad WCAG 2.2 AA.
- **Decisión:**
  - Next.js estable compatible con Node 20.19 (App Router) + TypeScript (`strict: true`).
  - Tailwind CSS v4 (con `@tailwindcss/postcss`) y variables CSS semánticas de diseño en `src/styles/tokens.css`, dejando preparada la capa de tokens para futuros temas oscuro y alto contraste.
  - Vitest + React Testing Library (`jsdom`) para pruebas unitarias y de componentes.
- **Consecuencias:** Arquitectura moderna sin runtime CSS-in-JS y validación rápida en CI local.

## ADR-003: Tipografía editorial y fallback offline seguro
- **Fecha:** 2026-12-10
- **Estado:** Aprobada (Sprint 0)
- **Contexto:** La identidad «archivo cinematográfico vivo» requiere una serif editorial para títulos y una sans-serif legible para interfaz y cuerpo. En entornos sin acceso a red durante el build, `next/font/google` puede fallar si intenta descargar fuentes en tiempo de compilación.
- **Decisión:** Configurar `Newsreader` (serif editorial) y `Plus Jakarta Sans` (sans-serif legible) con carga progresiva/fallback del sistema (`"Newsreader", "Georgia", "Times New Roman", serif` y `"Plus Jakarta Sans", system-ui, -apple-system, sans-serif`) que garantice que `next build` y `vitest` funcionen incluso sin conectividad externa.
- **Consecuencias:** Experiencia tipográfica coherente tanto en entornos conectados como en builds offline o de CI restringidos.

## ADR-004: Portadas tipográficas generativas y datos ficticios en Sprint 0
- **Fecha:** 2026-12-10
- **Estado:** Aprobada (Sprint 0)
- **Contexto:** Regla no negociable de propiedad intelectual: no copiar pósteres, sinopsis ni conectar APIs restringidas sin licencia documentada.
- **Decisión:** Todas las fichas del prototipo utilizan datos ficticios originales redactados desde cero y portadas tipográficas generativas propias de CINARA (SVG/CSS editorial con paleta cromática por género, título en serif, año y dirección/creación). No se conecta Supabase ni APIs externas en Sprint 0.
- **Consecuencias:** Cero riesgo legal y coherencia visual propia desde el primer día.

## ADR-005: Rutas secundarias controladas sin errores 404
- **Fecha:** 2026-12-10
- **Estado:** Aprobada (Sprint 0)
- **Contexto:** El menú principal de escritorio y la barra móvil incluyen accesos previstos para el MVP completo (`Comunidades`, `Buscar`, `Notificaciones`), pero el alcance de Sprint 0 se limita a 5 pantallas funcionales.
- **Decisión:** Implementar rutas controladas con un estado «Próximamente» claro y accesible para `/comunidades`, `/buscar` y `/notificaciones`, evitando respuestas `404` al navegar por la interfaz.
- **Consecuencias:** Navegación completa sin callejones sin salida durante pruebas visuales y de usabilidad.

---

## Preguntas abiertas pendientes para Sprints futuros
- **Revisión legal de edad mínima (13 años) y protecciones de menores:** pendiente antes del lanzamiento público (Sprint 7).
- **Flujo de recuperación accesible para MFA:** validar usabilidad y accesibilidad antes de hacerlo obligatorio en producción (Sprint 1 / Sprint 7).
- **Definición de proveedor autorizado para "Dónde ver":** por evaluar sin scraping ni APIs restringidas (Sprint 2+).
