# Spec 001: autenticación

> **Estado:** implementado · **Última actualización:** 2026-12-16 · **Autor:** Antonio Gómez Ruiz

## 1. Contexto

Toda la plataforma (cursos, escenarios de práctica, llamadas con IA) necesita saber **quién es el usuario** y **qué rol tiene**. Esta spec cubre la base: crear una cuenta, iniciar sesión, ver y editar el perfil propio y cerrar sesión, en el backend (API) y en el frontend (aplicación web).

Origen: tickets 01 (backend) y 02 (frontend) de la [bitácora](../../history/2026-12-16-project-log.md). Dominio: [`identity.md`](../../domains/identity.md).

## 2. Historias de usuario

- **HU1.** Como visitante, quiero crear una cuenta con mi correo y mi nombre legal, para poder usar la plataforma.
- **HU2.** Como usuario registrado, quiero iniciar sesión con mi correo y contraseña, para entrar a mi espacio.
- **HU3.** Como usuario, quiero que mi sesión se mantenga mientras la uso, sin volver a escribir mi contraseña a cada rato.
- **HU4.** Como usuario, quiero ver mis datos y corregir mis nombres o mi fecha de nacimiento.
- **HU5.** Como usuario, quiero cerrar sesión y que nadie pueda reutilizarla.
- **HU6.** Como administrador, quiero gestionar usuarios y roles desde el admin de Django.

## 3. Requisitos

| ID | Requisito |
|---|---|
| R1 | Login con **correo** (sin nombre de usuario), sin distinguir mayúsculas y minúsculas |
| R2 | Registro con nombre legal mexicano (primer nombre, segundo nombre opcional, apellido paterno, apellido materno), fecha de nacimiento, correo y contraseña |
| R3 | Solo mayores de 18 años |
| R4 | Contraseña de al menos 12 caracteres más las validaciones de Django (no común, no solo números, no parecida a los datos del usuario) |
| R5 | Todo usuario nuevo recibe el rol `student` |
| R6 | El registro **no** inicia sesión: el usuario va a la página de login con su correo ya escrito |
| R7 | Sesión con JWT: token de acceso de 10 minutos, token de refresco de 2 horas con rotación y lista negra |
| R8 | El frontend renueva el token de acceso automáticamente y reintenta la petición; si no puede, cierra la sesión |
| R9 | Logout invalida el token de refresco en el servidor |
| R10 | Perfil: ver todos los datos; editar solo nombres y fecha de nacimiento. El correo no se edita |
| R11 | Las páginas privadas exigen sesión; login y registro no se muestran a quien ya tiene sesión |
| R12 | Interfaz en español; mensajes de error claros junto al campo que falló |
| R13 | Las cuentas no se borran: se desactivan (`INACTIVE` / `SUSPENDED`) |

## 4. Criterios de aceptación

### Backend (API)

| ID | Dado | Cuando | Entonces |
|---|---|---|---|
| CA1 | Datos válidos de una persona de 18+ | `POST /api/auth/register/` | 201, se devuelve el perfil con `roles: ["student"]`, sin contraseña |
| CA2 | Un correo ya registrado (aunque cambien mayúsculas) | Se intenta registrar | 400 con error en `email` |
| CA3 | Una fecha de nacimiento de menor de edad | Se intenta registrar | 400 con error en `birth_date` |
| CA4 | Una contraseña corta, común o parecida al nombre | Se intenta registrar | 400 con errores en `password` |
| CA5 | Credenciales correctas (correo en cualquier combinación de mayúsculas) | `POST /api/auth/login/` | 200 con `access` y `refresh`; se actualiza `last_login` |
| CA6 | Credenciales incorrectas o cuenta no activa | Se intenta login | 401 |
| CA7 | Un `refresh` válido | `POST /api/auth/refresh/` | 200 con `access` y `refresh` nuevos; el `refresh` anterior queda en lista negra |
| CA8 | Un `refresh` válido | `POST /api/auth/logout/` | 200; ese `refresh` ya no sirve para refrescar (401) |
| CA9 | Un `access` válido | `GET /api/users/me/` | 200 con el perfil |
| CA10 | Sin token o con token inválido | `GET /api/users/me/` | 401 |
| CA11 | Un `access` válido | `PATCH /api/users/me/` con nombres o fecha | 200 con el perfil actualizado; `email`, `status`, `date_joined` y `last_login` no cambian aunque se envíen |
| CA12 | Cualquier usuario | `PUT /api/users/me/` | 405 |

### Frontend (aplicación web)

| ID | Dado | Cuando | Entonces |
|---|---|---|---|
| CA13 | Sin sesión | Se abre `/` o `/profile` | Redirige a `/login` y recuerda la página pedida |
| CA14 | En `/login` | Se envía el formulario vacío o con un correo inválido | Errores en español bajo cada campo, sin llamar al backend |
| CA15 | En `/login` | Credenciales incorrectas | Mensaje "Correo o contraseña incorrectos." |
| CA16 | En `/register` | Datos inválidos (menor de edad, contraseña corta, contraseñas distintas) | Errores bajo cada campo, sin llamar al backend |
| CA17 | En `/register` | El backend rechaza un campo (correo duplicado, contraseña común) | El mensaje del backend aparece bajo ese campo |
| CA18 | En `/register` | Registro exitoso | Va a `/login` con aviso de cuenta creada y el correo ya escrito |
| CA19 | En `/login` | Login exitoso | Va a la página recordada o a `/` ("Hola, {nombre}") |
| CA20 | Con sesión | Se recarga la página | La sesión se mantiene |
| CA21 | Con sesión | Se abre `/login` o `/register` | Redirige a `/` |
| CA22 | Con sesión y el `access` vencido | Se hace una petición | Se refresca **una sola vez** y la petición se reintenta sin que el usuario lo note |
| CA23 | Con `access` y `refresh` vencidos | Se hace una petición | Se cierra la sesión y se va a `/login` |
| CA24 | En `/profile` | Se editan nombres o fecha y se guarda | Mensaje de éxito y datos actualizados |
| CA25 | Con sesión | Clic en "Cerrar sesión" | Va a `/login`; el `refresh` queda en lista negra |
| CA26 | En `/login` | Clic en Google, Microsoft, Mi institución, "¿Olvidaste tu contraseña?" o "Recordar mi sesión" | Aviso "disponible próximamente" (simulados en el POC) |
| CA27 | Cualquier ruta inexistente | Se abre | Página 404 con enlace al inicio |

## 5. Fuera de alcance

- Recuperar contraseña y verificación de correo.
- Login con Google, Microsoft o institución (SSO): botones simulados.
- Endpoint para desactivar la cuenta y reactivación por el propio usuario.
- Menores de edad y consentimiento de tutores.
- Verificación de identidad (CURP / INE) y bloqueo del nombre legal.
- Límite de intentos de login (rate limiting).
- Pruebas automatizadas en el repositorio `prometheus_testing` (se validó con un sandbox, Postman y pruebas de navegador; ver `tasks.md`).

## 6. Preguntas abiertas

- El registro revela si un correo ya existe (CA2). Aceptable en el POC; revisar antes de producción.
- `LANGUAGE_CODE` sigue en `en-us`, así que algunos mensajes del backend llegan en inglés (por ejemplo, "This password is too common."). Cambiar a `es-mx` lo resuelve.
