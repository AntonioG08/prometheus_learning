# ADR 007: stack del frontend

> **Estado:** aceptado · **Fecha:** 2026-12-13 · **Decisores:** Antonio Gómez Ruiz

## Contexto

Necesitamos una SPA en español, rápida de construir, mantenible por un equipo pequeño y que sirva como espacio de aprendizaje real de frontend para el equipo.

## Decisión

| Pieza | Elección | Por qué |
|---|---|---|
| Lenguaje | TypeScript (modo estricto) | Errores atrapados antes de correr; contratos claros con la API |
| UI | React 19 | Estándar de la industria; experiencia previa del equipo |
| Empaquetador | webpack 5 + ts-loader | Elegido a propósito para entender y controlar el build (alternativa más rápida: Vite) |
| Estilos | Tailwind CSS 4 (PostCSS) | Diseño consistente sin hojas de estilo enormes; tokens de marca en `@theme` |
| Rutas | React Router 8 (modo declarativo) | Guardias de rutas simples con `<Outlet />` |
| Estado de sesión | Zustand 5 con `persist` | Mínimo código; accesible fuera de React (lo necesitan los interceptores) |
| Formularios | react-hook-form 7 + zod 4 | Validación declarativa y tipada |
| HTTP | axios | Interceptores para tokens y refresco |
| Calidad | ESLint 10 (configuración plana) + Prettier 3 | Reglas de hooks, código uniforme |
| Gestor de paquetes | npm | `package-lock.json` se sube al repositorio |

Estructura por funcionalidad: `src/app/` (rutas, layouts, guardias, páginas generales), `src/features/<area>/` (api, store, hooks, páginas, componentes), `src/shared/` (cliente HTTP, UI, validación). Alias `@/` → `src/`.

## Consecuencias

- webpack requiere más configuración que Vite; aceptado por el valor de aprendizaje y control.
- Node 26 o superior (`engines` en `package.json`).
- En el editor, la extensión Tailwind CSS IntelliSense evita la advertencia "Unknown at rule @theme" (ver la guía de instalación).
