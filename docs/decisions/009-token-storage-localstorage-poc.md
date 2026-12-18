# ADR 009: tokens en localStorage durante el POC

> **Estado:** aceptado · **Fecha:** 2026-12-15 · **Decisores:** Antonio Gómez Ruiz

## Contexto

El frontend necesita guardar los tokens JWT para que la sesión sobreviva a una recarga. Cada opción tiene un costo de seguridad distinto.

## Opciones consideradas

1. **Solo en memoria:** lo más seguro contra XSS, pero la sesión se pierde al recargar.
2. **localStorage:** simple y persistente, pero cualquier script que corra en la página puede leerlo (riesgo XSS).
3. **Refresh en cookie httpOnly + access en memoria:** lo recomendado para producción, pero requiere cambios en el backend (emitir y leer la cookie, CSRF, `SameSite`).

## Decisión

Opción 2 **solo durante el POC**: store de Zustand persistido en localStorage con la llave `prometheus-auth` (`access`, `refresh`, `user`).

Mitigaciones actuales: access de 10 minutos, refresco con rotación y lista negra, React escapa el contenido por defecto, sin `dangerouslySetInnerHTML`.

## Consecuencias

- Implementación mínima, sesión persistente.
- **Antes de producción** se debe migrar a la opción 3 con un ADR nuevo que reemplace a este.
