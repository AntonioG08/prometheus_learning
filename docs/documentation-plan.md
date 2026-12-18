# Plan de documentación

> **Estado:** borrador · **Última actualización:** 2026-12-18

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
| Roadmap del POC (demo con DataPulse) | `product/roadmap.md` | aprobado |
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
| 1 | Dominio de práctica | `domains/practice.md` | Ficha del escenario, sesión, modos, medidor, debrief (roadmap, M1) |
| 2 | Dominio de contenido | `domains/content.md` | Proveedor, curso, módulo, lección, progreso, examen (roadmap, C1) |
| 3 | Spec 002: cursos | `specs/002-courses/` | Rama 1 del roadmap |
| 4 | Spec 003: AI Mentor | `specs/003-ai-mentor/` | Rama 2 del roadmap |
| 5 | ADRs 010 a 012 | `decisions/` | Proveedor de voz, instrucciones por configuración, asistente que genera fichas |
| 6 | Dominio de inscripción | `domains/enrollment.md` | Fuera del POC: quién tiene acceso a qué y por qué |

## 3. ADRs candidatos

| Tema | Notas |
|---|---|
| Proveedor de voz e IA | OpenAI Realtime (probable; el equipo ya tiene cuenta con créditos). Será el ADR 010 |
| Canal de voz | API de voz en tiempo real (recomendado) o voz a texto → LLM → texto a voz |
| Separación actor / evaluador | El personaje no se evalúa a sí mismo: el debrief es una llamada aparte |
| Avatar visual | Voz primero en el POC; avatar visual después |
| Editor de escenarios | Decidido en el roadmap: pantalla de ajuste propia (estilo RPG) + asistente de creación |
| Despliegue | Contenedores, AWS, cuándo |
