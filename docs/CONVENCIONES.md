# Convenciones

> **Estado:** borrador · **Última actualización:** 2026-12-16

## 1. Idiomas

| Qué | Idioma |
|---|---|
| Contenido de la documentación | Español |
| Textos de la interfaz (lo que ve el usuario) | Español |
| Código, identificadores, comentarios en código | Inglés |
| Nombres de archivos y carpetas | Inglés |
| Mensajes de commit | Inglés |

## 2. Nombres de archivos y carpetas

- Documentación: **kebab-case** en inglés: `product-brief.md`, `practice-scenario.md`.
- Excepciones heredadas de la convención de DataPulse: `README.md`, `CONVENCIONES.md`, `REGISTRY.yaml`.
- Código: la convención de cada lenguaje (Python: `snake_case.py`; componentes React: `PascalCase.tsx`; otros módulos TypeScript: `camelCase.ts`).

## 3. Numeración

| Tipo | Formato | Ejemplo |
|---|---|---|
| Spec | `specs/NNN-nombre/` | `specs/001-authentication/` |
| ADR | `decisions/NNN-titulo.md` | `decisions/002-practice-modes-as-configuration.md` |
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

Cada funcionalidad vive en `specs/NNN-nombre/` con tres archivos (plantillas en [`templates/`](templates/)):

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

## 9. Commits

Formato [Conventional Commits](https://www.conventionalcommits.org/), en inglés, en imperativo y sin punto final:

```
<tipo>(<alcance opcional>): <descripción corta>
```

| Tipo | Cuándo |
|---|---|
| `feat` | Funcionalidad nueva |
| `fix` | Corrección de un error |
| `docs` | Solo documentación |
| `refactor` | Cambio de código sin cambiar comportamiento |
| `test` | Pruebas |
| `chore` | Configuración, dependencias, tareas de mantenimiento |

Ejemplos reales del repositorio: `feat(accounts): add custom User model and default roles`, `docs: bootstrap SDD docs and product brief`.

## 10. Ramas y pull requests

- `main` siempre funciona. Nadie hace push directo a `main`: todo entra por **pull request** con revisión de la otra persona.
- Ramas cortas, una por tarea: `feat/practice-call`, `fix/profile-roles`, `docs/adr-voice-provider`.
- Detalle del flujo: [`guides/contributing.md`](guides/contributing.md).

## 11. Reglas de trabajo del equipo

1. **Analizar → Planear → Ejecutar → Probar** en todo trabajo de código.
2. **POC antes que complejidad**: se construye lo que demuestra valor; sin sobreingeniería.
3. **Secretos fuera del repositorio**: `.env` nunca se sube ni se lee en voz alta (ni por personas en capturas, ni por agentes de IA). Solo `.env.example` con valores de ejemplo.
4. **Sin emojis** en código, commits ni documentación.
5. **Fin de línea LF** en todos los archivos de texto (lo fuerza `.gitattributes`), para trabajar igual en Windows, macOS y Linux.
6. **La documentación se actualiza en el mismo cambio que el código.**
7. **Agentes de IA:** ver los límites en [`AGENTS.md`](../AGENTS.md).
