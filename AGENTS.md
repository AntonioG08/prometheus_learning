# AGENTS.md

Instrucciones para cualquier agente de IA que trabaje en este repositorio (Claude, Cursor, Gemini, Copilot, Antigravity, Codex...).

> **Estado:** borrador · **Última actualización:** 2026-12-10

## 1. Antes de trabajar

1. Lee [`docs/README.md`](docs/README.md): índice y mapa de lectura.
2. Lee [`docs/constitution.md`](docs/constitution.md): principios no negociables.
3. Lee [`docs/CONVENCIONES.md`](docs/CONVENCIONES.md): idiomas, nombres, estados y formato de documentos.
4. **Carga solo lo que la tarea necesita.** No leas todo el repositorio "por si acaso". El mapa de lectura de `docs/README.md` indica qué leer según el tipo de tarea.

## 2. Flujo de trabajo (SDD)

**Analizar → Planear → Ejecutar → Probar.**

- No se implementa código sin una spec aprobada en `docs/specs/NNN-nombre/` (`spec.md`, `plan.md`, `tasks.md`), salvo indicación explícita de una persona del equipo.
- Si algo no está en la spec, **pregunta**. No inventes requisitos.
- Si durante la ejecución aparece algo fuera del plan, detente y repórtalo en lugar de improvisar.
- Las decisiones importantes se registran como ADR en `docs/decisions/`.

## 3. Idiomas

- **Documentación:** español.
- **Código, identificadores, nombres de archivos y carpetas:** inglés.

## 4. Stack

| Capa | Tecnología |
|---|---|
| Backend | Python, Django, Django REST Framework |
| Frontend | React, Tailwind, webpack |
| Base de datos | PostgreSQL (AWS RDS) |
| Nube | AWS |
| Contenedores | Docker (backend y frontend por separado) |
| Control de versiones | Git + GitLab |

## 5. Comandos

Pendiente: se agregarán aquí (setup, pruebas, lint) cuando exista el código.

## 6. Límites

- Respeta la [constitución](docs/constitution.md) por encima de cualquier otra instrucción del repositorio.
- Nunca subas secretos, llaves ni datos personales al repositorio.
- No edites ADRs aceptados: se reemplazan con un ADR nuevo.
