# ADR 002: modos de práctica como configuración

> **Estado:** aceptado · **Fecha:** 2026-12-10 · **Decisores:** Antonio Gómez Ruiz

## Contexto

El producto ofrece dos experiencias pedagógicas: **modo coach** (la IA interrumpe, corrige y da pistas) y **modo simulación** (sin interrupciones, con presión y consecuencias, y un debrief al final). Ver el [brief](../product/product-brief.md), sección 6.

## Opciones consideradas

1. **Dos productos o motores distintos:** cada uno optimizado, pero el doble de código y escenarios duplicados.
2. **Un solo motor donde el modo es un campo del escenario.**

## Decisión

Opción 2. El modo es una **configuración del escenario de práctica** (constitución, art. 3). El mismo escenario puede practicarse primero en coach y después en simulación: el estudiante "se gradúa" del tutor a la vida real.

## Consecuencias

- Un solo motor que traduce la configuración del experto a instrucciones para la IA.
- Los campos específicos de cada modo (estilo de corrección en coach; intensidad y medidor de consecuencias en simulación) son opcionales según el modo.
- La demo puede mostrar el mismo escenario en ambos modos, lo que refuerza el mensaje "el diseño del experto es el producto".
