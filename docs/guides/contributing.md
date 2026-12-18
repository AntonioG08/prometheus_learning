# Guía de contribución

> **Estado:** borrador · **Última actualización:** 2026-12-16

## 1. Antes de escribir código

1. Lee [`AGENTS.md`](../../AGENTS.md) (aplica también a personas), la [constitución](../constitution.md) y las [convenciones](../CONVENCIONES.md).
2. Busca la spec de lo que vas a hacer en [`specs/`](../specs/). Si no existe, se escribe primero (`spec.md`, `plan.md`, `tasks.md`, con las [plantillas](../templates/)) y se acuerda con el equipo.
3. Si tomas una decisión de arquitectura, regístrala como ADR en [`decisions/`](../decisions/).

## 2. Flujo con git y GitHub

```bash
git checkout main
git pull
git checkout -b feat/<tema-corto>       # o fix/, docs/, chore/
# ... trabajo y commits pequeños ...
git push -u origin feat/<tema-corto>
```

Después abre un **pull request** hacia `main` en GitHub.

- `main` está protegida: sin push directo, todo entra por pull request.
- La otra persona del equipo revisa y aprueba antes de hacer merge.
- Preferimos **squash and merge** para que cada funcionalidad quede como un solo commit limpio en `main`.

## 3. Commits

[Conventional Commits](https://www.conventionalcommits.org/), en inglés: `feat(frontend): add login page`. Tipos y ejemplos en [`CONVENCIONES.md`](../CONVENCIONES.md#9-commits). Sin emojis.

## 4. Lista de revisión antes del pull request

- [ ] El cambio cumple los criterios de aceptación de su spec.
- [ ] Frontend: `npm run typecheck`, `npm run lint`, `npm run format:check` y `npm run build` pasan.
- [ ] Backend: `poetry run python manage.py check` pasa; si cambiaste modelos, la migración está incluida.
- [ ] No hay secretos, `.env`, `db.sqlite3`, `node_modules/` ni `.venv/` en el cambio.
- [ ] La documentación afectada está actualizada (spec, dominio, ADR, guía, `REGISTRY.yaml`).
- [ ] Si agregaste una dependencia, explica por qué en la descripción del pull request.

## 5. Trabajar con agentes de IA

Los agentes leen `AGENTS.md` como punto de entrada y deben cargar solo lo necesario para la tarea. Revisa siempre lo que el agente produce antes de hacer commit: la persona que hace el commit es responsable del cambio.
