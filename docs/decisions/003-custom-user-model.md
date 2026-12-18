# ADR 003: modelo de usuario propio

> **Estado:** aceptado · **Fecha:** 2026-12-11 · **Decisores:** Antonio Gómez Ruiz

## Contexto

El usuario por defecto de Django usa nombre de usuario, tiene un solo apellido y no tiene fecha de nacimiento ni estados de cuenta. Cambiar el modelo de usuario después de la primera migración es muy costoso en Django, así que había que decidir antes de migrar.

## Opciones consideradas

1. **`User` por defecto + tabla de perfil:** sin trabajo inicial, pero login con nombre de usuario y datos repartidos en dos tablas.
2. **`AbstractUser`:** hereda nombre de usuario y campos que no usamos.
3. **`AbstractBaseUser` + `PermissionsMixin` con un manager propio:** control total de los campos, conservando permisos y grupos de Django.

## Decisión

Opción 3, con estas reglas (detalle en [`domains/identity.md`](../domains/identity.md)):

- **Login con correo**, guardado todo en minúsculas (el `normalize_email` de Django solo baja el dominio) y garantizado por una restricción en la base de datos.
- **Nombre legal mexicano:** primer nombre, segundo nombre opcional, apellido paterno y **apellido materno obligatorio** (el POC asume usuarios mexicanos). Máximo 150 caracteres cada uno.
- **Fecha de nacimiento y solo mayores de 18 años.**
- **Estado** `ACTIVE` / `INACTIVE` / `SUSPENDED`, sincronizado con `is_active` mediante `set_status()` y una restricción `CHECK`. Las cuentas no se borran.
- **Roles como grupos de Django** (`admin`, `teacher`, `student`), de muchos a muchos; `student` por defecto.
- Manager propio porque el de Django rompe `createsuperuser` cuando el campo de login es el correo.

## Consecuencias

- Reglas de negocio protegidas en la base de datos, no solo en el código.
- Extender a otros países requerirá relajar el apellido materno obligatorio (migración sencilla).
- Los grupos de Django dan permisos gratis en el admin y en DRF.
