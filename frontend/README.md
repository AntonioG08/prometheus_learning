# Prometheus: frontend

Aplicación web en React 19 + TypeScript + Tailwind CSS 4, empaquetada con webpack 5. Node 26 o superior.

- Instalación y ejecución: [`../docs/guides/local-setup.md`](../docs/guides/local-setup.md).
- Por qué este stack: [`../docs/decisions/007-frontend-stack.md`](../docs/decisions/007-frontend-stack.md).
- Cómo funcionan la sesión y las rutas: [`../docs/specs/001-authentication/plan.md`](../docs/specs/001-authentication/plan.md).

| Carpeta | Contenido |
|---|---|
| `src/app/` | Rutas, layouts, guardias y páginas generales |
| `src/features/<area>/` | Todo lo de una funcionalidad: llamadas a la API, store, hooks, páginas, componentes |
| `src/shared/` | Cliente HTTP, componentes de UI, validaciones compartidas |
| `public/` | Plantilla HTML |

```bash
npm ci          # instalar
npm run dev     # http://localhost:8080 (el backend debe estar corriendo)
```
