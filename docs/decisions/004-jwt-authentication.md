# ADR 004: autenticación con JWT

> **Estado:** aceptado · **Fecha:** 2026-12-12 · **Decisores:** Antonio Gómez Ruiz

## Contexto

El frontend es una aplicación separada (SPA) que habla con una API. Necesitamos sesiones seguras, que expiren, que se puedan cerrar de verdad y que no obliguen al usuario a escribir su contraseña a cada rato.

## Opciones consideradas

1. **Sesiones de Django con cookie:** simples, pero acoplan el frontend al dominio del backend y requieren CSRF en una API.
2. **Tokens opacos de DRF:** no expiran por sí solos.
3. **JWT con djangorestframework-simplejwt:** estándar, con expiración, rotación y lista negra.

## Decisión

Opción 3, con:

| Ajuste | Valor | Por qué |
|---|---|---|
| Token de acceso | 10 minutos | Si se roba, sirve poco tiempo |
| Token de refresco | 2 horas, con rotación | Cada refresco entrega uno nuevo: la sesión dura mientras se usa y caduca tras 2 horas de inactividad |
| Lista negra | Tras rotación y en logout | Un refresco usado o cerrado no se puede reutilizar |
| `UPDATE_LAST_LOGIN` | Sí | Auditoría básica |
| Llave de firma | `JWT_SIGNING_KEY`, **separada** de `DJANGO_SECRET_KEY` | Se puede rotar para cerrar todas las sesiones sin tocar el resto de Django (y viceversa); si una se filtra, la otra sigue a salvo |
| Registro | No inicia sesión | El usuario va al login con el correo escrito: flujo explícito y simple |

## Consecuencias

- El frontend debe renovar el token de acceso automáticamente (interceptores, ver [spec 001](../specs/001-authentication/plan.md)).
- Por la rotación con lista negra, el frontend necesita **refresco de vuelo único** para no quemar el token con dos refrescos simultáneos.
- Dónde guardar los tokens en el navegador: [ADR 009](009-token-storage-localstorage-poc.md).
