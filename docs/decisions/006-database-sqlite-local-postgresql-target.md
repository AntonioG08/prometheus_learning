# ADR 006: SQLite en local, PostgreSQL como destino

> **Estado:** aceptado · **Fecha:** 2026-12-10 · **Decisores:** Antonio Gómez Ruiz

## Contexto

El POC no tiene todavía recursos en la nube, y el equipo debe poder clonar y correr el proyecto en minutos. El destino de producción es AWS.

## Opciones consideradas

1. **PostgreSQL desde el día uno (local con Docker):** paridad total, pero más pasos de instalación.
2. **SQLite en local y PostgreSQL (AWS RDS) al desplegar.**

## Decisión

Opción 2. SQLite (`backend/db.sqlite3`, ignorado por git) para desarrollo; PostgreSQL en AWS RDS cuando haya despliegue.

## Consecuencias

- Instalación local sin base de datos externa.
- Evitar funciones exclusivas de un motor; las restricciones actuales (`CHECK`, `Lower`) funcionan en ambos.
- Al desplegar habrá que mover la configuración de `DATABASES` al entorno y correr las migraciones en PostgreSQL. Cada persona tiene su propia base local: los datos no se comparten (los grupos por defecto sí, porque los crea una migración).
