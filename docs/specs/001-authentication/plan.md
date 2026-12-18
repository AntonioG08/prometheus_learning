# Plan 001: autenticación

> **Estado:** implementado · **Última actualización:** 2026-12-16

## 1. Resumen del diseño

- **Backend:** app de Django `accounts` con un usuario propio ([ADR 003](../../decisions/003-custom-user-model.md)), API con DRF y JWT con SimpleJWT ([ADR 004](../../decisions/004-jwt-authentication.md)). La lógica de negocio vive en `services/` y las vistas son delgadas ([ADR 005](../../decisions/005-pragmatic-hexagonal-backend.md)).
- **Frontend:** React + TypeScript con webpack ([ADR 007](../../decisions/007-frontend-stack.md)). El servidor de desarrollo reenvía `/api` a Django, así que no hace falta CORS ([ADR 008](../../decisions/008-dev-proxy-instead-of-cors.md)). La sesión vive en un store de Zustand guardado en localStorage ([ADR 009](../../decisions/009-token-storage-localstorage-poc.md)).

## 2. Modelo de datos

Ver [`domains/identity.md`](../../domains/identity.md). Migraciones:

| Migración | Qué hace |
|---|---|
| `0001_initial` | Tabla de usuario con restricciones `user_is_active_matches_status` y `user_email_is_lowercase` |
| `0002_create_default_groups` | Crea los grupos `admin`, `teacher`, `student` (reversible) |

## 3. API

Base: `/api/`. Autenticación por defecto: `Authorization: Bearer <access>`. Permiso por defecto: autenticado.

| Método | Ruta | Auth | Entrada | Salida |
|---|---|---|---|---|
| POST | `auth/register/` | No | `email, password, first_name, middle_name, paternal_last_name, maternal_last_name, birth_date` | 201 + perfil |
| POST | `auth/login/` | No | `email, password` | 200 `{access, refresh}` |
| POST | `auth/refresh/` | No | `refresh` | 200 `{access, refresh}` (rotado) |
| POST | `auth/logout/` | No | `refresh` | 200 (refresh en lista negra) |
| GET | `users/me/` | Sí | | 200 + perfil |
| PATCH | `users/me/` | Sí | nombres y/o `birth_date` | 200 + perfil |

Perfil (`UserSerializer`): `email, first_name, middle_name, paternal_last_name, maternal_last_name, full_legal_name, birth_date, age, status, roles, date_joined, last_login`. Solo lectura: `email, status, date_joined, last_login` (además de los calculados).

Configuración relevante (`core/settings.py`):

| Ajuste | Valor |
|---|---|
| `ACCESS_TOKEN_LIFETIME` | 10 minutos |
| `REFRESH_TOKEN_LIFETIME` | 2 horas |
| `ROTATE_REFRESH_TOKENS` / `BLACKLIST_AFTER_ROTATION` | Sí / sí |
| `UPDATE_LAST_LOGIN` | Sí |
| `SIGNING_KEY` | `JWT_SIGNING_KEY` del entorno (distinta de `DJANGO_SECRET_KEY`) |
| Validadores de contraseña | Similitud (correo y nombres), mínimo 12, comunes, solo números |

Variables de entorno (`backend/.env`, plantilla en `.env.example`): `DJANGO_SECRET_KEY`, `DJANGO_DEBUG`, `DJANGO_ALLOWED_HOSTS`, `JWT_SIGNING_KEY`.

## 4. Frontend

### Rutas (`src/app/routes.tsx`)

| Ruta | Guardia | Layout | Página |
|---|---|---|---|
| `/login` | `RedirectIfAuthenticated` | `AuthLayout` | `LoginPage` |
| `/register` | `RedirectIfAuthenticated` | `AuthLayout` | `RegisterPage` |
| `/` | `RequireAuth` | `AppLayout` | `HomePage` |
| `/profile` | `RequireAuth` | `AppLayout` | `ProfilePage` |
| `*` | | | `NotFoundPage` |

- `RequireAuth` manda a `/login` y guarda la página pedida en `state.from`. `RedirectIfAuthenticated` regresa a esa página después del login.
- `AuthLayout`: tarjeta dividida; a la izquierda la marca sobre un fondo líquido animado (CSS puro, se apaga con "reducir movimiento"); a la derecha el formulario. En pantallas chicas se oculta el panel izquierdo.

### Sesión y HTTP

| Pieza | Archivo | Responsabilidad |
|---|---|---|
| Store | `features/auth/store.ts` | `access`, `refresh`, `user`; persistido en localStorage con la llave `prometheus-auth` |
| `useAuth` | `features/auth/hooks/useAuth.ts` | ¿Hay sesión? (existe `refresh`) y quién es el usuario |
| `useLogout` | `features/auth/hooks/useLogout.ts` | Lista negra en el backend y cierre local aunque el backend falle |
| Cliente HTTP | `shared/api/client.ts` | Instancia de axios con `baseURL: /api` y dos interceptores |
| Errores | `shared/api/errors.ts` | Convierte errores de DRF en errores por campo y mensajes en español |

Interceptores:
1. **Petición:** agrega `Authorization: Bearer <access>`, excepto en `/auth/` (un token vencido haría fallar con 401 incluso los endpoints públicos).
2. **Respuesta 401:** refresca y reintenta **una vez**. El refresco es de **vuelo único**: si varias peticiones fallan a la vez, sale un solo refresco y todas esperan, porque el backend rota y pone en lista negra el `refresh` y un segundo refresco con el token viejo fallaría. Si la petición salió con un token que ya no es el actual (otra petición ya refrescó), se reintenta con el nuevo sin refrescar otra vez. Si el refresco falla, se cierra la sesión y la guardia lleva a `/login`.

### Formularios

react-hook-form + zod. Las reglas compartidas de nombre y fecha (18+) viven en `shared/validation/person.ts` y reflejan las del backend; el backend sigue validando todo. Los errores 400 del backend se colocan bajo el campo correspondiente.

### Componentes compartidos (`shared/ui/`)

`TextField`, `PasswordField` (con botón para mostrar u ocultar), `Button` (estado de carga), `Alert`, `Logo`, `LiquidBackground`, `icons`.

## 5. Impacto y riesgos

| Riesgo | Mitigación |
|---|---|
| Tokens en localStorage legibles por scripts (XSS) | Aceptado en el POC ([ADR 009](../../decisions/009-token-storage-localstorage-poc.md)); cookie httpOnly en producción |
| Registro revela correos existentes | Aceptado en el POC; revisar antes de producción |
| Sin límite de intentos de login | Fuera de alcance; pendiente para producción |

## 6. ADRs relacionados

[003](../../decisions/003-custom-user-model.md), [004](../../decisions/004-jwt-authentication.md), [005](../../decisions/005-pragmatic-hexagonal-backend.md), [006](../../decisions/006-database-sqlite-local-postgresql-target.md), [007](../../decisions/007-frontend-stack.md), [008](../../decisions/008-dev-proxy-instead-of-cors.md), [009](../../decisions/009-token-storage-localstorage-poc.md).
