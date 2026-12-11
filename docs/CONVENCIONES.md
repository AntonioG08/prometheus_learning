# Convenciones

> **Estado:** borrador · **Última actualización:** 2026-12-10

## 1. Idiomas

| Qué | Idioma |
|---|---|
| Contenido de la documentación | Español |
| Código, identificadores, comentarios en código | Inglés |
| Nombres de archivos y carpetas | Inglés |
| Mensajes de commit | Inglés (formato por definir) |

## 2. Nombres de archivos y carpetas

- Formato **kebab-case** en inglés: `product-brief.md`, `practice-scenario.md`.
- Excepciones heredadas de la convención de DataPulse: `README.md`, `CONVENCIONES.md`, `REGISTRY.yaml`.

## 3. Numeración

| Tipo | Formato | Ejemplo |
|---|---|---|
| Spec | `specs/NNN-nombre/` | `specs/001-practice-call/` |
| ADR | `decisions/NNN-titulo.md` | `decisions/001-practice-modes-as-configuration.md` |
| Notas de reunión | `history/AAAA-MM-DD-tema.md` | `history/2027-01-15-weekly-sync.md` |

- `NNN` va de `001` a `999` y se asigna en orden. Nunca se reutiliza un número.

## 4. Estados de un documento

```
borrador → en revisión → aprobado → implementado
                              ↘ obsoleto / reemplazado por <id>
```

ADRs: `propuesto` → `aceptado` | `rechazado` → `reemplazado por NNN`.

## 5. Encabezado de cada documento

Cada documento inicia con una línea de metadatos:

```markdown
> **Estado:** borrador · **Última actualización:** AAAA-MM-DD
```

## 6. Estructura de una spec

Cada funcionalidad vive en `specs/NNN-nombre/` con tres archivos:

| Archivo | Responde | Contenido |
|---|---|---|
| `spec.md` | ¿Qué y por qué? | Contexto, historias de usuario, requisitos, **criterios de aceptación** (Dado / Cuando / Entonces), fuera de alcance |
| `plan.md` | ¿Cómo? | Diseño técnico, modelos, endpoints, componentes, impacto, ADRs relacionados |
| `tasks.md` | ¿En qué pasos? | Lista de tareas pequeñas y verificables (`T001`, `T002`...) |

## 7. Reglas de ADR

- Un ADR documenta **una** decisión: contexto, opciones consideradas, decisión, consecuencias.
- Un ADR **aceptado no se edita**. Si la decisión cambia, se crea uno nuevo que lo reemplaza.

## 8. Registro

- Todo documento nuevo se agrega a [`REGISTRY.yaml`](REGISTRY.yaml) y a [`documentation-plan.md`](documentation-plan.md) en el mismo cambio.
- Los enlaces entre documentos son **relativos** y apuntan solo a archivos dentro del repositorio.
