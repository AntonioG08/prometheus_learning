# Imágenes estáticas

Archivos que usa la página de inicio del POC. El servidor de desarrollo (`npm run dev`) los sirve en `/images/...`.
Si falta un archivo, la página muestra un marcador (iniciales o degradado) en su lugar.
Las rutas están definidas en `src/shared/images.ts`: si cambias un nombre o una extensión, actualízalo ahí.

| Archivo                            | Dónde se ve                                                          |
| ---------------------------------- | -------------------------------------------------------------------- |
| `logos/datapulse.png`              | Barra lateral y "Mis cursos"                                         |
| `logos/anahuac.png`                | Barra lateral y "Mis cursos"                                         |
| `logos/itesm.png`                  | Barra lateral                                                        |
| `logos/unam.png`                   | Barra lateral                                                        |
| `courses/data-analysis-python.png` | Portada de "Análisis de Datos con Python"                            |
| `courses/machine-learning.png`     | Portada de "Machine Learning desde Cero"                             |
| `courses/business-analytics.png`   | Portada de "Business Analytics" (Anáhuac)                            |
| `scenarios/restaurant.jpg`         | Escenario "Ordering in a Restaurant"                                 |
| `scenarios/hospital.png`           | Escenario "At the Hospital"                                          |
| `users/avatar.jpg`                 | Opcional: foto del usuario en la barra lateral (si falta, iniciales) |

Nota: el build de producción (`npm run build`) todavía no copia esta carpeta a `dist/`; para la demo se usa el servidor de desarrollo.
