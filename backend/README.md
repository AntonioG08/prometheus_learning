# Prometheus: backend

API en Django 6.1 + Django REST Framework, autenticación con JWT (SimpleJWT). Python 3.13 con Poetry.

- Instalación y ejecución: [`../docs/guides/local-setup.md`](../docs/guides/local-setup.md).
- Qué hace la API hoy: [`../docs/specs/001-authentication/plan.md`](../docs/specs/001-authentication/plan.md).

| Carpeta | Contenido |
|---|---|
| `core/` | Configuración del proyecto (`settings.py`, `urls.py`) |
| `accounts/` | Usuarios, roles, registro, login, perfil. Lógica de negocio en `services/`, vistas en `views/` |

Variables de entorno: copia `.env.example` a `.env` (nunca subas `.env`).
