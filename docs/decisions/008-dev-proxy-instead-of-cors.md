# ADR 008: proxy de desarrollo en lugar de CORS

> **Estado:** aceptado · **Fecha:** 2026-12-14 · **Decisores:** Antonio Gómez Ruiz

## Contexto

En desarrollo, el frontend corre en `localhost:8080` y Django en `127.0.0.1:8000`. Son orígenes distintos, así que el navegador bloquearía las llamadas a la API salvo que el backend habilite CORS.

## Opciones consideradas

1. **CORS con django-cors-headers:** el backend declara qué orígenes acepta. Una pieza más que configurar y mantener por entorno.
2. **Proxy del servidor de desarrollo de webpack:** el navegador solo habla con `localhost:8080`, y el servidor de desarrollo reenvía `/api/*` a Django. Para el navegador todo es el mismo origen.

## Decisión

Opción 2 (`devServer.proxy` en `frontend/webpack.config.js`). En producción se replica el mismo modelo: un solo dominio donde el balanceador o servidor web enruta `/api` al backend y el resto al frontend.

## Consecuencias

- Sin CORS ni django-cors-headers.
- El frontend siempre llama rutas relativas (`/api/...`).
- `DJANGO_ALLOWED_HOSTS` debe incluir `localhost` y `127.0.0.1` (Django revisa el encabezado `Host`, sin puerto).
- Si Django está apagado, el proxy responde con un error 50x; el frontend muestra "No pudimos conectar con el servidor".
- En AWS, cuidado con las revisiones de salud del balanceador: llegan con la IP como `Host` y Django las rechaza si no está permitida.
