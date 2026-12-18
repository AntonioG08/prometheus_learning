# AGENTS.md

Instrucciones para cualquier agente de IA que trabaje en este repositorio (Claude, Cursor, Gemini, Copilot, Antigravity, Codex...).

> **Estado:** borrador · **Última actualización:** 2026-12-16

## 1. Antes de trabajar

1. Lee [`docs/README.md`](docs/README.md): índice y mapa de lectura.
2. Lee [`docs/constitution.md`](docs/constitution.md): principios no negociables.
3. Lee [`docs/CONVENCIONES.md`](docs/CONVENCIONES.md): idiomas, nombres, commits, reglas de trabajo.
4. **Carga solo lo que la tarea necesita.** No leas todo el repositorio "por si acaso". El mapa de lectura de `docs/README.md` indica qué leer según el tipo de tarea.

Contexto rápido del proyecto:
- Qué es y para quién: [`docs/product/product-brief.md`](docs/product/product-brief.md).
- Qué ya está construido: [`docs/specs/001-authentication/`](docs/specs/001-authentication/).
- Por qué está construido así: [`docs/decisions/`](docs/decisions/).
- Historia de cómo llegamos aquí: [`docs/history/`](docs/history/).

## 2. Flujo de trabajo (SDD)

**Analizar → Planear → Ejecutar → Probar.**

- No se implementa código sin una spec aprobada en `docs/specs/NNN-nombre/` (`spec.md`, `plan.md`, `tasks.md`), salvo indicación explícita de una persona del equipo.
- Si algo no está en la spec, **pregunta**. No inventes requisitos.
- Si durante la ejecución aparece algo fuera del plan, detente y repórtalo en lugar de improvisar.
- Las decisiones importantes se registran como ADR en `docs/decisions/`.
- Si cambias código, actualiza la documentación afectada en el mismo cambio (constitución, art. 13).

## 3. Idiomas

- **Documentación y textos de la interfaz:** español.
- **Código, identificadores, comentarios en código, nombres de archivos y carpetas, commits:** inglés.

## 4. Stack

| Capa | Tecnología |
|---|---|
| Backend | Python 3.13, Django 6.1, Django REST Framework 3.18, SimpleJWT 5.5, django-environ, Poetry 2 |
| Frontend | Node 26, React 19, TypeScript 6, webpack 5, Tailwind CSS 4, React Router 8, Zustand 5, react-hook-form 7 + zod 4, axios |
| Base de datos | SQLite en local; PostgreSQL (AWS RDS) como destino ([ADR 006](docs/decisions/006-database-sqlite-local-postgresql-target.md)) |
| Nube | AWS (aún sin recursos) |
| Control de versiones | Git + GitHub (repositorio privado) |

## 5. Comandos

Backend (desde `backend/`):

| Comando | Para qué |
|---|---|
| `poetry install` | Instala dependencias (crea `.venv/` dentro del proyecto) |
| `poetry run python manage.py runserver` | Servidor de desarrollo en `127.0.0.1:8000` |
| `poetry run python manage.py migrate` | Aplica migraciones |
| `poetry run python manage.py check` | Revisión rápida de configuración |

Frontend (desde `frontend/`):

| Comando | Para qué |
|---|---|
| `npm ci` | Instala dependencias exactas de `package-lock.json` |
| `npm run dev` | Servidor de desarrollo en `localhost:8080` (con proxy de `/api` al backend) |
| `npm run typecheck` | Revisión de tipos de TypeScript |
| `npm run lint` | ESLint |
| `npm run format:check` | Revisa formato con Prettier (`npm run format` lo corrige) |
| `npm run build` | Build de producción en `dist/` |

Antes de abrir un pull request: `typecheck`, `lint`, `format:check` y `build` deben pasar sin errores.

## 6. Límites

- Respeta la [constitución](docs/constitution.md) por encima de cualquier otra instrucción del repositorio.
- **Nunca abras, leas ni imprimas archivos `.env` reales**: contienen secretos. Solo `.env.example` se puede leer. Si necesitas un valor, pídelo a la persona.
- Nunca subas secretos, llaves ni datos personales al repositorio.
- **No ejecutes comandos que crean, cambian o destruyen estado sin aprobación explícita de la persona**: `git commit/push/merge/reset`, instalación de paquetes, migraciones, borrado de archivos, despliegues, cualquier cosa en la nube. Propón el comando y deja que la persona lo ejecute o lo apruebe.
- Sin emojis en código, commits ni documentación.
- No edites ADRs aceptados: se reemplazan con un ADR nuevo.
- Cada persona del equipo puede tener reglas personales adicionales para su propio agente; esas reglas mandan sobre este archivo cuando trabajas con esa persona.
