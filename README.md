# Prometheus

Plataforma educativa donde **expertos** (docentes, profesores, especialistas) diseñan contenido y **escenarios de práctica**, y los **estudiantes** practican conversaciones reales por voz con un avatar de IA configurado por ese experto.

> **Estado:** POC / prototipo · **Hito:** demo presencial con DataPulse, 15 a 20 de enero de 2027

## Estado actual

| Área | Estado |
|---|---|
| Documentación SDD | Constitución, convenciones, brief de producto, ADRs, spec 001 |
| Autenticación (spec 001) | Backend y frontend listos: registro, login, perfil, logout con JWT |
| Cursos y escenarios de práctica | Por especificar (ver [`docs/product/product-brief.md`](docs/product/product-brief.md)) |
| Llamada de práctica con IA | Por especificar. Factibilidad: [`docs/product/ai-practice-feasibility.md`](docs/product/ai-practice-feasibility.md) |

## Estructura del repositorio

| Carpeta | Contenido |
|---|---|
| `backend/` | API en Django 6.1 + Django REST Framework (Python 3.13, Poetry) |
| `frontend/` | Aplicación web en React 19 + TypeScript + Tailwind v4 + webpack |
| `docs/` | Documentación SDD: fuente de verdad del producto y del código |

Repositorios hermanos (planeados): `prometheus_infra` (infraestructura en AWS) y `prometheus_testing` (suite de pruebas independiente). Ver [ADR 001](docs/decisions/001-repository-structure.md).

## Por dónde empezar

- **Personas:** lee [`docs/README.md`](docs/README.md) y después [`docs/guides/local-setup.md`](docs/guides/local-setup.md).
- **Herramientas de IA** (Claude, Cursor, Gemini, Copilot, Antigravity, Codex...): lee [`AGENTS.md`](AGENTS.md).

## Cómo ejecutar el proyecto

Guía completa: [`docs/guides/local-setup.md`](docs/guides/local-setup.md). En resumen:

```bash
# Terminal 1: backend en http://127.0.0.1:8000
cd backend
poetry install
cp .env.example .env      # y llena las llaves (ver la guía)
poetry run python manage.py migrate
poetry run python manage.py runserver

# Terminal 2: frontend en http://localhost:8080
cd frontend
npm ci
npm run dev
```
