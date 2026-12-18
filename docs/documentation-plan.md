# Plan de documentación

> **Estado:** borrador · **Última actualización:** 2026-12-16

## 1. Documentos existentes

| Documento | Ruta | Estado |
|---|---|---|
| Índice de documentación | `README.md` | borrador |
| Constitución | `constitution.md` | borrador |
| Convenciones | `CONVENCIONES.md` | borrador |
| Plan de documentación | `documentation-plan.md` | borrador |
| Registro | `REGISTRY.yaml` | borrador |
| Brief de producto | `product/product-brief.md` | borrador |
| Factibilidad de la llamada de práctica con IA | `product/ai-practice-feasibility.md` | borrador |
| Glosario | `domains/glossary.md` | borrador |
| Dominio de identidad | `domains/identity.md` | implementado |
| Spec 001: autenticación | `specs/001-authentication/` | implementado |
| ADRs 001 a 009 | `decisions/` | aceptado |
| Guía de instalación local | `guides/local-setup.md` | borrador |
| Guía de contribución | `guides/contributing.md` | borrador |
| Bitácora de tickets 00 a 02 | `history/2026-12-16-project-log.md` | borrador |
| Lluvia de ideas inicial | `history/2026-12-10-initial-brainstorm.md` | histórico |
| Plantillas | `templates/` | borrador |

## 2. Documentos planeados

| Prioridad | Documento | Ruta prevista | Notas |
|---|---|---|---|
| 1 | Roadmap hacia la demo con DataPulse | `product/roadmap.md` | Hito: 15 a 20 de enero de 2027 |
| 2 | Dominio de práctica | `domains/practice.md` | Escenario de práctica, sesión, modo, evaluación, debrief |
| 3 | Spec de la llamada de práctica (spike) | `specs/002-.../` | La pieza de mayor riesgo y mayor valor |
| 4 | Dominio de contenido | `domains/content.md` | Curso pequeño de la demo: cursos y lecciones |
| 5 | Spec de cursos y escenarios | `specs/00N-.../` | Por definir en el roadmap |
| 6 | ADR de proveedor de voz e IA | `decisions/NNN-...` | Con números reales del spike |
| 7 | Dominio de inscripción | `domains/enrollment.md` | Fuera del POC: quién tiene acceso a qué y por qué |

## 3. ADRs candidatos

| Tema | Notas |
|---|---|
| Proveedor de voz e IA | Gemini Live vs OpenAI Realtime, decidir con el spike |
| Canal de voz | API de voz en tiempo real (recomendado) o voz a texto → LLM → texto a voz |
| Separación actor / evaluador | El personaje no se evalúa a sí mismo: el debrief es una llamada aparte |
| Avatar visual | Voz primero en el POC; avatar visual después |
| Editor de escenarios | Django admin para la demo vs formulario propio |
| Despliegue | Contenedores, AWS, cuándo |
