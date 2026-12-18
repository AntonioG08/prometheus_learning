# ADR 001: estructura de repositorios

> **Estado:** aceptado · **Fecha:** 2026-12-10 (actualizado 2026-12-16: GitHub) · **Decisores:** Antonio Gómez Ruiz

## Contexto

El producto tiene un backend, un frontend, infraestructura en la nube y una suite de pruebas. Somos un equipo pequeño que necesita moverse rápido, pero queremos fronteras claras desde el inicio.

## Opciones consideradas

1. **Un solo monorepo con todo:** simple, pero mezcla ciclos de vida muy distintos (infraestructura, pruebas, aplicación).
2. **Un repositorio por componente** (backend, frontend, infra, testing): fronteras claras, pero mucha coordinación para un cambio que toca backend y frontend.
3. **Repositorio `app` con backend y frontend, más `infra` y `testing` aparte.**

## Decisión

Opción 3:

| Repositorio | Contenido |
|---|---|
| `prometheus_app` | `backend/` (Django) y `frontend/` (React). Se despliegan como **dos contenedores** separados |
| `prometheus_infra` | Infraestructura en AWS (planeado) |
| `prometheus_testing` | Suite de pruebas independiente que incluye `prometheus_app` como submódulo de git (planeado) |

Control de versiones: **Git + GitHub**, repositorio privado. (El plan original decía GitLab; se cambió a GitHub el 2026-12-16 al sumarse un segundo desarrollador.)

## Consecuencias

- Un cambio de funcionalidad que toca API y pantalla vive en un solo pull request.
- La documentación SDD vive en `prometheus_app/docs/`.
- `infra` y `testing` se crean cuando haya algo que poner en ellos; mientras tanto no hay recursos en la nube.
