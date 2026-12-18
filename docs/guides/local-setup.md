# Guía de instalación local

> **Estado:** borrador · **Última actualización:** 2026-12-16

Objetivo: clonar el repositorio y tener backend y frontend corriendo en tu máquina, con login funcionando, en unos 15 minutos.

## 1. Requisitos

| Herramienta | Versión | Cómo comprobar |
|---|---|---|
| Git | cualquiera reciente | `git --version` |
| Python | **3.13** (el proyecto exige `>=3.13,<3.14`) | `python --version` (en Windows también `py -3.13 --version`) |
| Poetry | 2.x | `poetry --version` |
| Node.js | **26** o superior | `node -v` |
| npm | 11 | `npm -v` |

- **Node en Windows:** usa [nvm-windows](https://github.com/coreybutler/nvm-windows) (`nvm install 26` y `nvm use 26`). En macOS o Linux, [nvm](https://github.com/nvm-sh/nvm).
- **Editor recomendado:** VS Code con las extensiones Python, ESLint, Prettier y **Tailwind CSS IntelliSense**.

## 2. Clonar

```bash
git clone <url-del-repositorio-en-github>
cd prometheus_app
```

El archivo `.gitattributes` fuerza fin de línea LF en todos los archivos de texto, así que no importa tu sistema operativo.

## 3. Backend

```bash
cd backend
poetry install            # crea backend/.venv con las dependencias
```

Si Poetry no encuentra Python 3.13: `poetry env use <ruta-a-python3.13>` y repite `poetry install`.

### 3.1 Variables de entorno

Copia la plantilla (nunca subas `.env` al repositorio: está en `.gitignore`):

```bash
cp .env.example .env              # Git Bash, macOS, Linux
copy .env.example .env            # Windows CMD
```

Genera **dos llaves distintas**, una para `DJANGO_SECRET_KEY` y otra para `JWT_SIGNING_KEY`:

```bash
poetry run python -c "import secrets; print(secrets.token_urlsafe(50))"
```

`token_urlsafe` evita caracteres como `$` o `#` que confunden a los archivos `.env`. Resultado esperado de `.env` (con tus llaves):

```
DJANGO_SECRET_KEY=<llave-1>
DJANGO_DEBUG=True
DJANGO_ALLOWED_HOSTS=localhost,127.0.0.1
JWT_SIGNING_KEY=<llave-2>
```

### 3.2 Base de datos y usuario administrador

```bash
poetry run python manage.py migrate          # crea db.sqlite3 y los grupos admin/teacher/student
poetry run python manage.py createsuperuser  # correo, nombres, fecha de nacimiento, contraseña
```

**Importante:** `createsuperuser` no asigna roles. Entra a `http://127.0.0.1:8000/admin/`, abre tu usuario y agrégale los grupos que necesites (por ejemplo `admin` y `student`). Problema conocido, ver [`tasks.md`](../specs/001-authentication/tasks.md) (T018).

### 3.3 Correr

```bash
poetry run python manage.py runserver        # http://127.0.0.1:8000
```

Prueba rápida: `http://127.0.0.1:8000/api/users/me/` debe responder **401** (la API está viva y exige token).

## 4. Frontend

En otra terminal:

```bash
cd frontend
npm ci              # instala exactamente lo de package-lock.json
npm run dev         # http://localhost:8080
```

Abre `http://localhost:8080`: debes llegar al login. Crea una cuenta en "Regístrate", inicia sesión y prueba "Mi perfil" y "Cerrar sesión".

El servidor de desarrollo reenvía `/api/*` a `127.0.0.1:8000` ([ADR 008](../decisions/008-dev-proxy-instead-of-cors.md)), así que **el backend debe estar corriendo**.

### 4.1 Scripts

| Script | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo con recarga automática |
| `npm run typecheck` | Revisión de tipos |
| `npm run lint` | ESLint |
| `npm run format` / `format:check` | Prettier (corrige / solo revisa) |
| `npm run build` | Build de producción en `dist/` |

### 4.2 Advertencia "Unknown at rule @theme" en VS Code

No es un error: el revisor de CSS integrado de VS Code no conoce las reglas de Tailwind v4. Instala **Tailwind CSS IntelliSense** y agrega a tu configuración de usuario (`Ctrl+Shift+P` → "Preferences: Open User Settings (JSON)"):

```json
"files.associations": { "*.css": "tailwindcss" }
```

## 5. Problemas comunes

| Síntoma | Causa probable | Solución |
|---|---|---|
| El backend no arranca: `ImproperlyConfigured: Set the DJANGO_SECRET_KEY` | Falta `.env` o una variable | Revisa la sección 3.1 |
| "No pudimos conectar con el servidor" en el login | Django apagado | Corre `runserver` |
| `DisallowedHost` en la consola de Django | Falta el host en `DJANGO_ALLOWED_HOSTS` | Debe incluir `localhost,127.0.0.1` |
| Mensajes del backend en inglés ("This password is too common.") | `LANGUAGE_CODE` está en `en-us` | Pendiente T019; no afecta el funcionamiento |
| "Roles" vacío en el perfil | Usuario creado con `createsuperuser` | Asigna grupos en el admin (sección 3.2) |
| En desarrollo cada página pide sus datos dos veces | `React.StrictMode` monta los componentes dos veces a propósito (solo en desarrollo) | Normal; en producción ocurre una vez |
