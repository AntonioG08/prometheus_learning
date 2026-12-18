# Dominio: identidad

> **Estado:** implementado · **Última actualización:** 2026-12-16

## 1. Propósito

Quién es cada persona en la plataforma, cómo entra y qué puede hacer. Implementado en la spec [001-authentication](../specs/001-authentication/).

## 2. Entidades

### Usuario (`accounts.User`)

| Campo | Tipo | Reglas |
|---|---|---|
| `email` | correo, único | Identificador para iniciar sesión. Se guarda **todo en minúsculas** (restricción en la base de datos). No se puede cambiar desde el perfil |
| `first_name` | texto (150) | Obligatorio |
| `middle_name` | texto (150) | Opcional (segundo nombre) |
| `paternal_last_name` | texto (150) | Obligatorio |
| `maternal_last_name` | texto (150) | Obligatorio: el POC asume usuarios mexicanos |
| `birth_date` | fecha | Obligatoria. Solo mayores de 18 años |
| `status` | `ACTIVE` / `INACTIVE` / `SUSPENDED` | Ver reglas de estado |
| `status_changed_at` | fecha y hora | Se actualiza al cambiar el estado |
| `is_active` | booleano | **Derivado** del estado, no editable directamente |
| `is_staff` | booleano | Acceso al admin de Django |
| `date_joined`, `last_login` | fecha y hora | `last_login` se actualiza en cada login con JWT |

Propiedades calculadas: `full_legal_name` (nombre completo en formato mexicano) y `age`.

### Rol (grupo de Django)

| Rol | Nombre en código | Cómo se obtiene |
|---|---|---|
| Estudiante | `student` | Automático al registrarse (API o admin) |
| Docente | `teacher` | Lo asigna un administrador |
| Administrador | `admin` | Lo asigna un administrador |

Los grupos se crean con una migración de datos (`0002_create_default_groups`).

## 3. Reglas de negocio e invariantes

1. **Login con correo**, sin nombre de usuario. El correo se normaliza a minúsculas al guardar, al registrarse y al iniciar sesión, así que `Ana@Mail.com` y `ana@mail.com` son la misma cuenta.
2. **Solo mayores de 18 años** durante el POC (menores requieren consentimiento de tutores: constitución, art. 8).
3. **Estado e `is_active` siempre coinciden**: `is_active` es verdadero solo si `status = ACTIVE`. Se cambia con `set_status()` y lo garantiza una restricción `CHECK` en la base de datos.
4. **Las cuentas no se borran, se desactivan** (`INACTIVE` o `SUSPENDED`).
5. **Roles de muchos a muchos**: un docente también puede ser estudiante.
6. **Contraseña**: mínimo 12 caracteres, no común, no solo números y no parecida al correo ni a los nombres. Sin obligar símbolos especiales.
7. Del perfil propio solo se pueden editar nombres y fecha de nacimiento. A futuro, la verificación de identidad (CURP / INE) bloqueará el nombre legal.

## 4. Relación con otros dominios

- **Práctica y contenido** (planeados): el rol `teacher` crea cursos y escenarios; el rol `student` los consume.
- **Inscripción** (fuera del POC): decidirá a qué cursos tiene acceso cada estudiante.

## 5. Implementación

| Dónde | Qué |
|---|---|
| `backend/accounts/models.py` | `User`, `UserManager`, `UserStatus`, `Role`, validación de edad |
| `backend/accounts/services/registration.py` | `register_user` y `assign_default_role` |
| `backend/accounts/admin.py` | Admin de Django adaptado al usuario propio |
| `frontend/src/features/auth/` | Sesión, login, registro, logout |
| `frontend/src/features/profile/` | Ver y editar el perfil |

## 6. Problema conocido

Un superusuario creado con `createsuperuser` **no recibe ningún rol** (el rol por defecto solo se asigna al registrarse por la API o al crear el usuario en el admin). Solución mientras tanto: asignarle los grupos desde el admin de Django. Ver [`tasks.md`](../specs/001-authentication/tasks.md).
