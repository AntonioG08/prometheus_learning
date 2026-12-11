# Plan de documentación

> **Estado:** borrador · **Última actualización:** 2026-12-10

## 1. Documentos existentes

| Documento | Ruta | Estado |
|---|---|---|
| Índice de documentación | `README.md` | borrador |
| Constitución | `constitution.md` | borrador |
| Convenciones | `CONVENCIONES.md` | borrador |
| Plan de documentación | `documentation-plan.md` | borrador |
| Registro | `REGISTRY.yaml` | borrador |
| Brief de producto | `product/product-brief.md` | borrador |

## 2. Documentos planeados

| Prioridad | Documento | Ruta prevista | Notas |
|---|---|---|---|
| 1 | Revisión y aprobación del brief de producto | `product/product-brief.md` | Siguiente paso |
| 2 | Glosario (lenguaje del dominio) | `domains/glossary.md` | Experto, escenario, sesión, modo, debrief... |
| 3 | Dominio de práctica | `domains/practice.md` | Escenario de práctica, sesión, evaluación, debrief |
| 4 | Dominio de contenido | `domains/content.md` | Cursos y lecciones |
| 5 | Dominio de identidad | `domains/identity.md` | Usuarios y roles |
| 6 | Dominio de inscripción | `domains/enrollment.md` | Quién tiene acceso a qué y por qué |
| 7 | Primera spec del POC | `specs/001-.../` | Por definir tras aprobar el brief |
| 8 | Plantillas | `templates/` | Spec, plan, tareas, ADR, dominio |
| 9 | Guía de instalación local | `guides/local-setup.md` | Cuando exista código |

## 3. ADRs candidatos

| Tema | Notas |
|---|---|
| Estructura de repositorios | Monorepo `app` (2 contenedores) + repos `infra` y `testing` |
| Base de datos | PostgreSQL en AWS RDS |
| Modos de práctica como configuración | Coach y simulación sobre un mismo motor |
| Separación actor / evaluador | El personaje no se evalúa a sí mismo |
| Canal de voz | Voz a texto → LLM → texto a voz, o API de voz en tiempo real |
| Avatar visual | Voz primero en el POC; avatar visual después |
| Proveedor de IA | Por definir |
