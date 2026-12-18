# Tareas 001: autenticación

> **Estado:** implementado · **Última actualización:** 2026-12-16

## Backend (ticket 01, terminado el 2026-12-12)

| ID | Tarea | Verificación | Estado |
|---|---|---|---|
| T001 | Proyecto Django 6.1 con Poetry (Python 3.13, `.venv` local, modo sin paquete), paquete `core` | `manage.py check` | [x] |
| T002 | `.gitignore` en la raíz; secretos desde el entorno con django-environ; `.env.example` | La app no arranca sin `DJANGO_SECRET_KEY` | [x] |
| T003 | App `accounts`: usuario propio, manager, estados, restricciones en la base de datos | 18 revisiones del modelo en sandbox | [x] |
| T004 | Migración de datos con los grupos por defecto | Grupos presentes tras `migrate` | [x] |
| T005 | Admin de Django adaptado (formularios, campos de solo lectura, rol por defecto, `set_status`) | 14 revisiones del admin en sandbox | [x] |
| T006 | DRF + SimpleJWT: registro, login, refresh, logout, `users/me` | 27 revisiones de la API en sandbox | [x] |
| T007 | Pruebas manuales en Postman | 12 de 15 casos ejecutados por Antonio | [x] |

## Frontend (ticket 02, terminado el 2026-12-16)

| ID | Tarea | Verificación | Estado |
|---|---|---|---|
| T008 | F1: Node 26, `npm init`, dependencias | `node -v`, `npm -v` | [x] |
| T009 | F2: TypeScript + webpack + servidor de desarrollo con proxy | Página de prueba responde 401 desde `/api/users/me/` | [x] |
| T010 | F3: Tailwind v4 | Estilos visibles | [x] |
| T011 | F4: router, layouts, páginas, guardias | Redirecciones con y sin sesión | [x] |
| T012 | F5: cliente HTTP con interceptores y refresco; store de sesión | CA22 y CA23 | [x] |
| T013 | F6: páginas de login (diseño con fondo líquido) y registro | CA13 a CA21, CA26 | [x] |
| T014 | F7: perfil (ver y editar) y logout | CA24, CA25 | [x] |
| T015 | Revisión end to end en navegador (backend real + servidor de desarrollo) | 19 de 19 escenarios en sandbox; prueba manual de Antonio | [x] |
| T016 | F8: lista de verificación manual escrita, formato Postman | Documento en `guides/` | [ ] |

## Pendientes de limpieza y seguimiento

| ID | Tarea | Estado |
|---|---|---|
| T017 | Borrar `backend/accounts/views.py` (sobrante de `startapp`; las vistas viven en el paquete `views/`) | [ ] |
| T018 | Asignar rol al superusuario: hoy `createsuperuser` no asigna grupos (ver `domains/identity.md`) | [ ] |
| T019 | `LANGUAGE_CODE = 'es-mx'` para mensajes del backend en español | [ ] |
| T020 | Pruebas automatizadas de los criterios de aceptación en `prometheus_testing` (constitución, art. 12) | [ ] |
