# decisions/

Registros de decisiones de arquitectura (ADR): `NNN-titulo.md`. Plantilla: [`../templates/adr-template.md`](../templates/adr-template.md).

Cada ADR contiene: contexto, opciones consideradas, decisión y consecuencias.

- Estados: `propuesto` → `aceptado` | `rechazado` → `reemplazado por NNN`.
- Un ADR aceptado **no se edita**; se reemplaza con uno nuevo.

## ADRs

| ADR | Decisión | Estado |
|---|---|---|
| [001](001-repository-structure.md) | Repositorio `app` con backend y frontend; `infra` y `testing` aparte; GitHub | aceptado |
| [002](002-practice-modes-as-configuration.md) | Coach y simulación son una configuración del escenario, no dos productos | aceptado |
| [003](003-custom-user-model.md) | Usuario propio: login con correo, nombre legal mexicano, 18+, estados, roles como grupos | aceptado |
| [004](004-jwt-authentication.md) | JWT con SimpleJWT: 10 min / 2 h, rotación y lista negra, llave de firma separada | aceptado |
| [005](005-pragmatic-hexagonal-backend.md) | Lógica de negocio en `services/`, vistas delgadas; puertos y adaptadores completos solo para el proveedor de IA | aceptado |
| [006](006-database-sqlite-local-postgresql-target.md) | SQLite en local, PostgreSQL (RDS) como destino | aceptado |
| [007](007-frontend-stack.md) | React + TypeScript + webpack + Tailwind + React Router + Zustand + react-hook-form/zod + axios | aceptado |
| [008](008-dev-proxy-instead-of-cors.md) | Proxy del servidor de desarrollo en lugar de CORS | aceptado |
| [009](009-token-storage-localstorage-poc.md) | Tokens en localStorage solo durante el POC; cookie httpOnly en producción | aceptado |

Candidatos: ver [`documentation-plan.md`](../documentation-plan.md).
