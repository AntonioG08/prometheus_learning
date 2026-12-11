# Constitución de Prometheus

> **Estado:** borrador · **Versión:** 0.1 · **Última actualización:** 2026-12-10

Principios no negociables del producto y de la ingeniería. Toda spec, plan y línea de código debe respetarlos. Si una decisión entra en conflicto con esta constitución, gana la constitución, o se modifica la constitución mediante un ADR.

---

## Parte I. Producto

### Artículo 1. El experto es el autor
El docente o especialista diseña el contenido **y** los escenarios de práctica: el personaje, el nivel, el tema, los objetivos, los límites y la forma de evaluar. La IA ejecuta el diseño del experto; no inventa el plan de estudios ni sustituye su criterio.

### Artículo 2. Una herramienta, no magia
Prometheus es una herramienta para personas que quieren aprender y practicar. No promete convertir a nadie en experto ni sustituye a escuelas, docentes o plataformas existentes. Ningún texto, demo o material comercial debe afirmar lo contrario.

### Artículo 3. Dos modos de práctica, un solo motor
- **Modo coach:** la IA interrumpe para corregir, dar pistas y volver a intentar.
- **Modo simulación:** sin interrupciones, con presión y consecuencias realistas, y una **retroalimentación estructurada (debrief) al final**.

El modo es una **configuración del escenario**, no un producto aparte.

### Artículo 4. Límites en dos niveles
- **Nivel docente:** el experto calibra la intensidad del escenario (presión, tono, consecuencias).
- **Nivel plataforma:** existe un techo absoluto que ningún escenario puede superar. Puede haber presión realista, pero nunca humillación, acoso, discriminación ni contenido inapropiado para la edad del estudiante.

### Artículo 5. Fidelidad al material del experto
Las respuestas de la IA se basan en el material y las instrucciones del experto. En áreas sensibles (por ejemplo, medicina o psicología), la IA no debe inventar datos; si algo no está cubierto, lo reconoce.

### Artículo 6. Evaluación transparente
Toda retroalimentación al estudiante se basa en la rúbrica del experto y debe poder explicarse: qué se evaluó, qué se observó y por qué.

### Artículo 7. Accesible para México
El producto se diseña para ser accesible: interfaz en español, dispositivos y conexiones comunes, y costos que permitan llegar a muchas personas.

---

## Parte II. Datos y seguridad

### Artículo 8. Protección de datos personales y de menores
- Se recolecta solo la información necesaria.
- Las grabaciones de voz y las transcripciones son datos sensibles: se protegen, se limita su retención y su acceso.
- Los menores de edad requieren consentimiento de madre, padre o tutor y reglas adicionales.
- Se cumple la legislación mexicana vigente de protección de datos personales.

### Artículo 9. Mínimo privilegio
Cada componente, usuario y servicio tiene solo los permisos que necesita. Ningún secreto vive en el repositorio.

---

## Parte III. Ingeniería

### Artículo 10. POC antes que complejidad
Primero se construye lo que demuestra el valor del producto. No se agrega complejidad sin una necesidad demostrada.

### Artículo 11. Especificar antes de construir
Se sigue el ciclo **Analizar → Planear → Ejecutar → Probar**. No se implementa una funcionalidad sin `spec.md`, `plan.md` y `tasks.md` aprobados.

### Artículo 12. Toda funcionalidad se prueba
Cada criterio de aceptación de una spec tiene al menos una prueba que lo verifica.

### Artículo 13. La documentación es la fuente de verdad
Lo que el equipo necesita saber vive en `docs/`. Si el código y la documentación no coinciden, se corrige uno de los dos en el mismo cambio.

---

## Gobierno de esta constitución

- Cualquier cambio se propone mediante un ADR en `decisions/` y actualiza la versión de este documento.
- Mientras el estado sea **borrador**, los artículos pueden ajustarse libremente.
