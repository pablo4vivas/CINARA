# CINARA — CONTEXTO MAESTRO PARA GOOGLE ANTIGRAVITY
**Versión 1.2 · 10 de diciembre de 2026**  
**Objetivo:** construir una aplicación web real, escalable y original con presupuesto $0 USD en MVP. Este documento es la fuente principal de contexto del proyecto.

---

## 1. Instrucción principal para Antigravity

Actúa como arquitecto de software, diseñador de producto y desarrollador full-stack senior. Construiremos **CINARA**, una plataforma audiovisual y social original para descubrir películas, series y anime, registrar lo que las personas ven, valorar títulos, publicar reseñas, conversar y crear comunidades.

Lee este documento completo antes de crear o modificar archivos. No intentes construir todo en una sola operación. Trabaja por fases pequeñas, verificables y con código mantenible.

**Reglas de trabajo obligatorias**
1. Antes de cada fase, explica brevemente el objetivo, archivos que crearás/modificarás, decisiones técnicas, riesgos y criterios de aceptación.
2. Implementa una fase a la vez. No avances hasta ejecutar y revisar lint, typecheck y pruebas correspondientes.
3. No inventes decisiones de producto. Si falta una decisión importante, registra una pregunta abierta y propone una opción razonada sin asumir que fue aprobada.
4. No confundas una maqueta con una función terminada. Una función solo está terminada si funciona, persiste datos cuando corresponde, respeta permisos y tiene pruebas.
5. Usa TypeScript, componentes reutilizables, separación clara de responsabilidades y nombres consistentes.
6. Construye primero una experiencia responsive y accesible. Objetivo de referencia: WCAG 2.2 AA.
7. No uses secretos, claves privadas ni service-role keys en el navegador ni en el repositorio.
8. No descargues, copies, raspes ni reutilices activos protegidos sin licencia documentada. En desarrollo utiliza datos ficticios y portadas tipográficas originales.
9. No copies código, marca, textos, diseño distintivo, ilustraciones, iconos ni composición de competidores.
10. Mantén actualizados `README.md`, `docs/DECISIONS.md` (registro de decisiones) y `docs/TASKS.md` (tareas pendientes). Documenta cómo ejecutar y probar el proyecto.

## 2. Visión y posicionamiento

CINARA no es solo un catálogo ni una red social genérica. Integra:
- Descubrimiento de películas, series y anime.
- Fichas audiovisuales completas.
- Biblioteca personal y seguimiento de lo visto.
- Valoraciones comunitarias y críticas profesionales separadas.
- Feed social, reseñas, listas, debates y comunidades.
- Recomendaciones y afinidad entre usuarios.
- Información de dónde ver legalmente cada título, por país, cuando exista un proveedor autorizado.

**Principio central:** «No sé qué ver. Voy a CINARA, porque quiero saber qué está disfrutando la gente de verdad».

- Protagonismo equilibrado entre descubrimiento audiovisual y comunidad.
- Página de inicio híbrida: editorial/cinematográfica + actividad social.
- Feed predeterminado: **Para ti**, combinando afinidad, calidad, actualidad y diversidad.
- La popularidad no debe dar visibilidad ilimitada. Ser verificado o pagar no aumenta el peso de las valoraciones ni compra alcance algorítmico.
- Mercado inicial hispanohablante; idioma inicial español.
- Web responsive primero; aplicaciones móviles nativas en una etapa posterior.
- Catálogo inicial: películas, series y anime. Documentales y otros formatos se incorporan después.

## 3. Identidad visual y experiencia

Crear una identidad propia bajo el concepto **«archivo cinematográfico vivo»**:
- **Tema inicial (MVP):** Construir exclusivamente sobre el tema claro principal (marfil, beige, arena, marrones suaves y neutros), dejando tokens preparados para futuros temas de contraste/oscuro.
- Serif elegante/editorial para títulos; sans serif legible para interfaz y cuerpo.
- Estética contemporánea, cinematográfica, cálida y premium, sin imitar a otra plataforma.
- Equilibrio entre tarjetas visuales, contenido editorial, conversación, rankings y colecciones; no llenar todas las pantallas de pósteres.
- Tarjetas de títulos con jerarquía propia; usar **portadas tipográficas generativas** diseñadas por CINARA (SVG/CSS editorial con título en serif, año, director/creador y paleta cromática por género) cuando no exista imagen licenciada.
- Escritorio: navegación consistente y menú fijo. Móvil: barra inferior con accesos principales.
- Menú principal igual para todos; inicio personalizado por usuario.
- Panel de inicio con feed, recomendaciones y actividad.
- Personalización moderada: CINARA organiza la interfaz; el usuario ajusta intereses y cuánto contenido social desea ver.
- Onboarding guiado y saltable para gustos e intereses.
- Accesibilidad: tamaño de texto, contraste, movimiento reducido, navegación por teclado, foco visible, etiquetas y lectores de pantalla (WCAG 2.2 AA).

## 4. Perfiles, seguimiento y privacidad

Tipos de perfil:
1. Usuario estándar.
2. Cinéfilo/participante destacado.
3. Creador.
4. Crítico verificado.
5. Publicación verificada.

La verificación valida identidad, categoría o credenciales; nunca significa que la opinión sea correcta ni concede más peso en rankings.

- Cada persona elige perfil público o privado.
- Perfiles públicos: seguimiento libre.
- Perfiles privados: solicitud y aprobación.
- Privacidad independiente para perfil, biblioteca, listas/favoritos, estadísticas, actividad y mensajería.
- Bloquear, silenciar, restringir, gestionar bloqueos y denunciar.
- Apelaciones con explicación y revisión humana.
- Edad mínima inicialmente considerada: 13 años, **pendiente de revisión legal y de protecciones para menores antes del lanzamiento**.
- MFA fue elegido como requisito en el diseño previo; validar usabilidad, accesibilidad y recuperación segura antes de imponerlo en producción.

## 5. Navegación y secciones

### Portada pública
- Identidad y propuesta de CINARA.
- Títulos destacados, rankings y colecciones editoriales.
- Acceso a explorar fichas públicas y registrarse.

### Inicio autenticado
- Panel personalizado con feed Para ti, recomendaciones y actividad.
- Feed equilibrado: personas, comunidades, críticos, creadores, publicaciones y tendencias.
- No premiar artificialmente seguidores, pagos o insignias.

### Explorar
- Combinación de categorías, géneros, tendencias y colecciones.
- Colecciones oficiales, creadas por usuarios y colaborativas entre comunidades.
- Tendencias combinan popularidad, crecimiento reciente, valoraciones y conversación.
- Filtros básicos visibles; filtros avanzados desplegables.
- Una sección general de estrenos y novedades.
- Curación editorial importante: selecciones temáticas y recomendaciones del equipo.
- Descubrimiento combina gustos, diversidad y sorpresas; evitar mostrar siempre lo mismo.

### Buscar
- Búsqueda tradicional con filtros (PostgreSQL full-text en MVP).
- Búsqueda inteligente por recuerdos/descripciones en lenguaje natural en Etapa 2.

## 6. Catálogo y fichas audiovisuales

### Estrategia de catálogo MVP ($0)
- El MVP arranca con un **catálogo curado inicial** (datos factuales básicos + sinopsis propias redactadas desde cero) ampliable mediante un flujo de **"Sugerir título nuevo"** enviado por usuarios y aprobado por moderación. No se conectan APIs externas de pago o con restricciones comerciales (como TMDB o AniList).
- Modelo común para títulos, con atributos específicos por tipo (película, serie, anime).
- Series y anime organizados por temporadas y episodios; admitir partes, especiales y formatos propios del anime.
- Relaciones: secuelas, precuelas, remakes, adaptaciones, spin-offs, universos compartidos, sagas y colecciones.
- Títulos con nombre original, internacional y localizaciones por idioma.
- Deduplicar registros conservando IDs internos propios.

### Ficha audiovisual
- Diseño híbrido: editorial cinematográfico + conversación social integrada.
- Información ampliada cuando esté disponible: sinopsis propia, fechas, duración, géneros, países, idiomas, clasificación, reparto, equipo, productoras, premios y curiosidades.
- Portada tipográfica generativa CINARA (SVG/CSS) salvo que exista imagen con licencia documentada.
- Conversaciones integradas: reseñas, opiniones, debates, listas y publicaciones vinculadas al título.
- Títulos relacionados mediante relaciones directas y recomendaciones.
- Disponibilidad detallada por país, plataforma y modalidad cuando existan datos autorizados, con fecha de actualización.
- Diferenciar información confirmada, no disponible y aportes de usuarios pendientes de revisión.

## 7. Biblioteca, ratings y recomendaciones

### Biblioteca personal
Estados: **Por ver, Viendo, Visto, En pausa y Abandonado**. Un estado activo por usuario y título, editable.
- Series/anime: seguimiento sencillo por temporada/episodio por defecto; seguimiento detallado por episodio opcional.
- Estadísticas personales completas previstas: títulos, horas, géneros, años/décadas, actividad mensual/anual, directores/actores/países favoritos, evolución y rachas.
- Privacidad granular de biblioteca y estadísticas.

### Valoraciones
- Escala de 1 a 10, con incrementos de 0,5.
- Solo se puede valorar después de marcar el título como **Visto**.
- Una valoración activa por usuario/título; se puede actualizar.
- Pregunta de recomendación separada: «¿La recomendarías?».
- Mostrar distribución, cantidad de votos y porcentaje de recomendación.
- **Community Score** es el indicador popular principal.
- **Critics Score** separado, solo para críticos verificados y nunca altera Community Score ni rankings populares.
- Ajuste estadístico para muestras pequeñas, umbral mínimo e indicación de incertidumbre.
- Antimanipulación: una nota activa por cuenta/título, detección de bots/brigading/patrones, auditoría y moderación.

### Recomendaciones y afinidad
- Aprendizaje de gustos con ratings y actividad (listas, búsquedas, favoritos, títulos vistos).
- «Gente como tú»: compatibilidad por gustos audiovisuales compartidos, nunca por seguidores.

## 8. Publicaciones, comentarios y comunidades

### Formatos de publicación
- Reseñas de películas, series y anime.
- Opiniones/publicaciones de texto.
- Listas personales.
- Encuestas y votaciones.
- Imágenes propias/autorizadas.
- Preguntas, teorías y debates.
- Videos cortos: etapa posterior, no MVP inicial.

### Reacciones e interacciones
Reacciones disponibles:
- Me gusta 👍 | Me encanta ❤️ | Me sorprendió 😮 | No era lo que esperaba 🤔 | Me hizo reír 😂 | Me emocionó 😢

Acciones: comentar, responder, compartir dentro de CINARA, guardar y reportar.
- Spoilers con etiquetas manuales y ocultación.
- Borradores con guardado automático y edición con historial.

### Comunidades
- Cualquier usuario registrado puede crear comunidades públicas o privadas desde el inicio, sujeto a controles anti-spam.
- Públicas: visibles y unirse libremente. Privadas: ingreso por solicitud y aprobación, solo miembros ven el contenido.
- Roles: creador, administrador, moderador y miembro.

### Moderación
- Moderación automática + humana, cola central con prioridades, evidencias, apelaciones y auditoría de acciones administrativas.

## 9. Notificaciones, mensajería y eventos

- **Notificaciones:** Centro interno y correo; preferencias por categoría y estado leído/pendiente.
- **Mensajería:** **Etapa 2**, no bloquear el MVP.
- **Eventos:** Eventos audiovisuales básicos; salas en vivo para etapa posterior.

## 10. Administración interna

- MVP debe incluir un panel interno básico para aprobar sugerencias de catálogo, gestionar usuarios, revisar reportes y auditar acciones.

## 11. Modelo de negocio

- Modelo mixto: gratuito + Premium (definido tras validar tracción; sin pagos ni anuncios en MVP).
- Regla inviolable: pagar no compra puntuaciones, visibilidad algorítmica, seguidores ni mayor peso en ratings.

## 12. Arquitectura técnica ($0 MVP)

**Stack elegido**
- Frontend: Next.js (App Router) + React + TypeScript.
- UI: Tailwind CSS + componentes accesibles propios y tokens de diseño.
- Backend/datos: Supabase (Free Tier) + PostgreSQL.
- Auth: email + Google OAuth.
- Seguridad de datos: Row Level Security (RLS) en todas las tablas expuestas y validación en servidor.
- Storage: Supabase Storage (Free Tier) con compresión WebP en cliente.
- Hosting: Vercel (Hobby Free Tier, subdominio `.vercel.app` en beta).
- Repositorio: GitHub privado + GitHub Actions CI.
- Búsqueda: PostgreSQL full-text (`tsvector`) en MVP; pgvector/embeddings en Etapa 2.
- Pruebas: **Vitest + React Testing Library** (unitarias/componentes) y **Playwright** (E2E).

### Modelo de datos inicial sugerido
- Identidad: `profiles`, `user_settings`, `follows`, `blocks`, `verification_requests`.
- Catálogo: `titles`, `title_submissions`, `title_translations`, `seasons`, `episodes`, `people`, `credits`, `title_relations`, `field_provenance`.
- Biblioteca: `user_title_status`, `user_ratings`, `user_recommendations`, `watch_progress`.
- Social: `posts`, `post_versions`, `post_media`, `comments`, `reactions`, `saved_posts`.
- Comunidades: `communities`, `community_members`, `community_roles`, `community_posts`.
- Moderación: `reports`, `moderation_cases`, `moderation_actions`, `appeals`, `audit_logs`.
- Colecciones: `collections`, `collection_items`, `collection_collaborators`.
- Notificaciones: `notifications`, `notification_preferences`.
- Administración: `admin_roles`, `admin_permissions`, `support_tickets`, `system_events`.

## 13. Derechos de autor, datos y marcas: reglas no negociables

- **Regla de oro:** que algo esté visible en Internet no significa permiso para copiarlo, almacenarlo o redistribuirlo.
- Sin licencia comercial documentada, usar **portadas tipográficas generativas** propias de CINARA y sinopsis redactadas desde cero.
- No hacer scraping ni conectar APIs restringidas (TMDB comercial, AniList, Jikan) sin autorización escrita.
- Mantener registro de procedencia por activo (`field_provenance`).

## 14. Seguridad, privacidad y calidad

- Mínimo privilegio, RLS en todas las tablas expuestas, claves privadas solo en servidor, rate limiting, validación en servidor y accesibilidad WCAG 2.2 AA verificable.

## 15. Alcance de construcción

### MVP público
1. Portada pública e identidad CINARA.
2. Registro/login email y Google, perfil y privacidad básica.
3. Catálogo curado inicial (películas, series, anime) + flujo de sugerencia de títulos.
4. Fichas audiovisuales con portadas tipográficas generativas.
5. Biblioteca con cinco estados.
6. Ratings 1–10 con medios puntos y recomendación independiente.
7. Feed Para ti inicial.
8. Seguir usuarios y privacidad pública/privada.
9. Posts/reseñas/listas, comentarios, reacciones, guardados y reportes.
10. Comunidades públicas y privadas básicas.
11. Explorar, colecciones, tendencias básicas y filtros.
12. Panel administrativo básico (moderación y aprobación de títulos).
13. Términos, privacidad, contacto y política de propiedad intelectual antes de abrir al público.

### Etapa 2 y posterior
- Mensajería, búsqueda semántica por recuerdos, estadísticas avanzadas, notificaciones completas, editor con versiones, eventos y Premium.

## 16. Plan de desarrollo por sprints

- **Sprint 0 — Base técnica y prototipo visual:** Repo, Next.js + TS + Tailwind + Vitest, tokens visuales, documentación viva (`README.md`, `docs/DECISIONS.md`, `docs/TASKS.md`) y 5 pantallas navegables con datos ficticios y portadas tipográficas generativas.
- **Sprint 1 — Identidad:** Conectar Supabase, registro/login email y Google, perfil, esquema inicial, RLS y pruebas de permisos.
- **Sprint 2 — Catálogo:** Modelo de títulos, semilla curada, flujo de sugerencia de títulos, búsqueda full-text y fichas audiovisuales.
- **Sprint 3 — Biblioteca y ratings:** Estados de biblioteca, ratings, recomendación y Community Score.
- **Sprint 4 — Social:** Feed, publicaciones, comentarios, reacciones, guardados, follows y reportes.
- **Sprint 5 — Comunidades:** Crear, solicitar/unirse, privacidad, roles básicos, publicaciones y comentarios.
- **Sprint 6 — Explorar y Admin básico:** Colecciones, tendencias, filtros y panel de moderación/aprobación de títulos.
- **Sprint 7 — Calidad y beta:** Pruebas E2E Playwright, accesibilidad, seguridad, rendimiento y despliegue beta en Vercel.

## 17. Primera tarea concreta para Antigravity (Sprint 0)

**No construyas todavía todo el producto. Empieza con Sprint 0 y un prototipo visual navegable.**

1. Inicializa Git y crea el proyecto Next.js (App Router) con TypeScript y Tailwind CSS en el workspace actual.
2. Configura estructura de carpetas, `lint`, `typecheck` (`tsc --noEmit`) y **Vitest + React Testing Library**.
3. Crea la documentación viva: `README.md`, `docs/DECISIONS.md` y `docs/TASKS.md`.
4. Define tokens de diseño CINARA (tema claro principal: marfil, beige, arena, marrones suaves y neutros; tipografía editorial serif + sans serif; espaciado, radios, sombras y estados WCAG 2.2 AA).
5. Construye solo estas **cinco pantallas visuales** con navegación funcional entre ellas, datos ficticios originales y **portadas tipográficas generativas**:
   - Portada pública (`/`).
   - Inicio autenticado de demostración (`/inicio`, sin auth real todavía).
   - Explorar (`/explorar`).
   - Ficha audiovisual de un título ficticio (`/titulo/[slug]`).
   - Perfil de usuario ficticio (`/perfil/[username]`).
6. Asegúrate de que los enlaces secundarios del menú principal y barra móvil (como Comunidades, Buscar o Notificaciones) muestren estados controlados ("Próximamente") sin producir errores `404`.
7. Haz responsive para escritorio, tablet y móvil, incluyendo estados vacíos, carga y error.
8. Ejecuta `lint`, `typecheck` y `vitest`. Corrige todo antes de cerrar.
9. No conectes Supabase, APIs externas ni pagos todavía.