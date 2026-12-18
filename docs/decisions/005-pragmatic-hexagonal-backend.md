# ADR 005: hexagonal pragmático en el backend

> **Estado:** aceptado · **Fecha:** 2026-12-12 · **Decisores:** Antonio Gómez Ruiz

## Contexto

Queremos una arquitectura que permita cambiar piezas externas (sobre todo el proveedor de voz e IA, que cambia de modelos y precios muy rápido) sin reescribir el producto. Pero una arquitectura hexagonal completa (puertos y adaptadores para todo) en un POC de Django agrega mucha ceremonia.

## Opciones consideradas

1. **Django clásico:** lógica en vistas y modelos. Rápido, pero la lógica queda atada a HTTP y al ORM.
2. **Hexagonal completo en todo el backend.**
3. **Hexagonal pragmático:** lógica de negocio en `services/` (casos de uso), vistas delgadas; puertos y adaptadores completos **solo** donde hay una dependencia externa que va a cambiar.

## Decisión

Opción 3.

- Cada app tiene `services/` con los casos de uso (por ejemplo, `accounts/services/registration.py`). Las vistas validan la entrada con serializers, llaman al servicio y responden.
- El ORM de Django se usa directamente en los servicios (sin repositorios abstractos) mientras no haga falta otra cosa.
- **El proveedor de IA y voz irá detrás de un puerto propio** con un adaptador por proveedor: cambiar de proveedor será escribir un adaptador nuevo, no una reescritura.

## Consecuencias

- La lógica se puede probar sin HTTP.
- Poca ceremonia donde no aporta.
- Regla para el equipo: si una vista empieza a tener reglas de negocio, se mueven a `services/`.
