# Documentación de Prometheus

> **Estado:** borrador · **Última actualización:** 2026-12-16

Esta carpeta es la **fuente de verdad** del producto y del código. Seguimos **SDD (Specification-Driven Development)**: primero se especifica, después se construye.

## 1. Documentos raíz

| Documento | Para qué sirve |
|---|---|
| [`constitution.md`](constitution.md) | Principios no negociables del producto y la ingeniería |
| [`CONVENCIONES.md`](CONVENCIONES.md) | Idiomas, nombres, numeración, estados, commits y reglas de trabajo |
| [`documentation-plan.md`](documentation-plan.md) | Qué documentos existen y cuáles están planeados |
| [`REGISTRY.yaml`](REGISTRY.yaml) | Índice legible por máquinas de todos los documentos |

## 2. Carpetas

| Carpeta | Contenido |
|---|---|
| [`product/`](product/) | Brief de producto, factibilidad de la llamada con IA |
| [`domains/`](domains/) | Glosario y modelo de dominio por área |
| [`specs/`](specs/) | Especificaciones por funcionalidad: `spec.md`, `plan.md`, `tasks.md` |
| [`decisions/`](decisions/) | Registros de decisiones de arquitectura (ADR) |
| [`guides/`](guides/) | Instalación local y cómo contribuir |
| [`history/`](history/) | Bitácora del proyecto, lluvia de ideas inicial y notas de reuniones |
| [`templates/`](templates/) | Plantillas para specs, planes, tareas, ADRs y dominios |

## 3. Mapa de lectura

Siempre: este archivo + `constitution.md` + `CONVENCIONES.md`. Después, solo lo que la tarea necesite:

| Tipo de tarea | Leer además |
|---|---|
| Producto, alcance o planeación | `product/` |
| Modelado de datos o reglas de negocio | `domains/` |
| Implementar una funcionalidad | `specs/NNN-.../` de esa funcionalidad + el dominio relacionado |
| Tocar autenticación, usuarios o roles | `specs/001-authentication/` + `domains/identity.md` |
| Entender por qué algo se hizo así | `decisions/` |
| Preparar el entorno o contribuir | `guides/` |
| Entender cómo llegamos aquí | `history/` |

## 4. Ciclo de trabajo

| Fase | Artefacto |
|---|---|
| **Analizar** | `product/`, `domains/`, `spec.md` (qué y por qué, criterios de aceptación) |
| **Planear** | `plan.md` + ADRs en `decisions/` |
| **Ejecutar** | `tasks.md` → código |
| **Probar** | Criterios de aceptación de `spec.md` |
