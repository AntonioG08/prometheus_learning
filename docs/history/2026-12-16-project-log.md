# Bitácora del proyecto: tickets 00 a 02

> **Estado:** borrador · **Última actualización:** 2026-12-16

Resumen de cómo arrancó Prometheus, para quien se suma al equipo. Las decisiones vigentes viven en sus documentos (enlazados); esto es contexto.

## Ticket 00: base SDD y análisis de la idea (2026-12-10, terminado)

- **Idea de origen:** una docente de inglés y francés en México. Su material de calidad podría llegar a cualquiera por internet, pero la práctica oral no escala: no puede conversar con cada estudiante. Ver el [brief](../product/product-brief.md).
- **Primera lluvia de ideas** (en inglés): plataforma unificada tipo marketplace con espacios institucionales para escuelas y universidades. Ver [`2026-12-10-initial-brainstorm.md`](2026-12-10-initial-brainstorm.md). Se mantiene como **visión de distribución a futuro**.
- **Producto definido:** práctica orquestada por expertos. El docente diseña contenido y escenarios; el estudiante practica por voz con un avatar de IA, en modo coach o simulación ([ADR 002](../decisions/002-practice-modes-as-configuration.md)).
- **Documentación SDD** siguiendo la convención de DataPulse más la carpeta `product/`: constitución, convenciones, plan de documentación, registro, `AGENTS.md`, brief.
- Decisiones: los repositorios son la fuente de verdad del equipo; documentación en español y código en inglés; los agentes de IA cargan solo lo que la tarea necesita.
- Commit: `docs: bootstrap SDD docs and product brief`.

## Ticket 01: autenticación, backend (2026-12-10 a 2026-12-12, terminado)

- Django 6.1 con Poetry (Python 3.13), paquete de proyecto `core`, secretos desde el entorno.
- App `accounts`: usuario propio, roles como grupos, admin adaptado, API con DRF y SimpleJWT ([ADR 003](../decisions/003-custom-user-model.md), [ADR 004](../decisions/004-jwt-authentication.md), [ADR 005](../decisions/005-pragmatic-hexagonal-backend.md)).
- Validado con 59 revisiones automáticas en un sandbox y pruebas manuales en Postman.
- Commits: `chore(backend): initialize Django 6.1 project with Poetry`, `feat(accounts): add custom User model and default roles`, `feat(accounts): add JWT authentication API and admin integration`.

## Factibilidad de la llamada con IA (2026-12-12)

Investigación de costos y opciones para la llamada de voz: viable y barata con APIs de voz en tiempo real. Presupuesto aprobado: hasta USD 100. Ver [`ai-practice-feasibility.md`](../product/ai-practice-feasibility.md).

## Ticket 02: autenticación, frontend (2026-12-13 a 2026-12-16, terminado)

- Node 26, React 19, TypeScript, webpack, Tailwind v4 ([ADR 007](../decisions/007-frontend-stack.md)); proxy de desarrollo en lugar de CORS ([ADR 008](../decisions/008-dev-proxy-instead-of-cors.md)).
- F1 a F7: configuración, router y guardias, cliente HTTP con interceptores y refresco de vuelo único, store de sesión ([ADR 009](../decisions/009-token-storage-localstorage-poc.md)), login con el diseño de tarjeta dividida y fondo líquido animado, registro, perfil y logout.
- Validado con 19 escenarios end to end en navegador contra el backend real, y prueba manual de Antonio.
- Pendiente: F8 (lista de verificación manual escrita). Ver [`tasks.md`](../specs/001-authentication/tasks.md).

## Presentación para el equipo (2026-12-15)

Se preparó una presentación en español (PDF y versión interactiva) para invitar a un segundo desarrollador. Se sumó al proyecto el **2026-12-16**.

## Acuerdos del 2026-12-16

- El código pasa a un **repositorio privado en GitHub** (antes se planeaba GitLab) para compartirlo con el nuevo desarrollador.
- **Sin recursos en la nube** por ahora.
- **Hito:** demo presencial con DataPulse alrededor del **15 al 20 de enero de 2027**.
- **Alcance de la demo:** un curso pequeño alojado en la plataforma y 2 o 3 escenarios de práctica con el experto de IA.
- Siguiente paso: roadmap hacia la demo.

## Preguntas abiertas

- ¿La docente de idiomas participa como aliada de diseño?
- Proveedor de voz e IA (se decide con el spike).
- Modelo de negocio.
- Editor de escenarios para la demo: ¿admin de Django o formulario propio?
