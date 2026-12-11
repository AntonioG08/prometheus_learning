# Documentación de Prometheus

> **Estado:** borrador · **Última actualización:** 2026-12-10

Esta carpeta es la **fuente de verdad** del producto y del código. Seguimos **SDD (Specification-Driven Development)**: primero se especifica, después se construye.

## 1. Documentos raíz

| Documento | Para qué sirve |
|---|---|
| [`constitution.md`](constitution.md) | Principios no negociables del producto y la ingeniería |
| [`CONVENCIONES.md`](CONVENCIONES.md) | Idiomas, nombres, numeración, estados y formato |
| [`documentation-plan.md`](documentation-plan.md) | Qué documentos existen y cuáles están planeados |
| [`REGISTRY.yaml`](REGISTRY.yaml) | Índice legible por máquinas de todos los documentos |

## 2. Carpetas

| Carpeta | Contenido |
|---|---|
| [`product/`](product/) | Visión, brief de producto, usuarios y recorridos |
| [`domains/`](domains/) | Modelo de dominio por área y glosario |
| [`specs/`](specs/) | Especificaciones por funcionalidad: `spec.md`, `plan.md`, `tasks.md` |
| [`decisions/`](decisions/) | Registros de decisiones de arquitectura (ADR) |
| [`guides/`](guides/) | Guías prácticas: instalación local, pruebas, contribución |
| [`history/`](history/) | Notas y resúmenes de reuniones |
| [`templates/`](templates/) | Plantillas para specs, planes, tareas, ADRs y dominios |

## 3. Mapa de lectura

Siempre: este archivo + `constitution.md` + `CONVENCIONES.md`. Después, solo lo que la tarea necesite:

| Tipo de tarea | Leer además |
|---|---|
| Producto, alcance o planeación | `product/` |
| Modelado de datos o reglas de negocio | `domains/` |
| Implementar una funcionalidad | `specs/NNN-.../` de esa funcionalidad + el dominio relacionado |
| Entender por qué algo se hizo así | `decisions/` |
| Preparar el entorno o correr pruebas | `guides/` |
| Retomar acuerdos de reuniones | `history/` |

## 4. Ciclo de trabajo

| Fase | Artefacto |
|---|---|
| **Analizar** | `product/`, `domains/`, `spec.md` (qué y por qué, criterios de aceptación) |
| **Planear** | `plan.md` + ADRs en `decisions/` |
| **Ejecutar** | `tasks.md` → código |
| **Probar** | Criterios de aceptación de `spec.md` |
