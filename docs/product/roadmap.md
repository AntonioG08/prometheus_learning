# Roadmap del POC: demo con DataPulse

> **Estado:** aprobado · **Última actualización:** 2026-12-18 · **Autores:** Antonio Gómez Ruiz y Osvaldo

## 1. Objetivo y fechas

Llegar a la reunión presencial con DataPulse con un POC que muestre, funcionando en vivo, los dos pilares de Prometheus: **Cursos** y **AI Mentor** (nombre de trabajo).

| Hito | Fecha |
|---|---|
| Congelar funcionalidades | miércoles 14 de enero de 2027 |
| POC terminado | viernes 16 de enero de 2027 |
| Colchón (solo errores, ensayos y video) | 19 al 23 de enero de 2027 |

## 2. Cómo leer este roadmap

El trabajo se descompone en un árbol de cinco niveles. Los niveles 3 y 4 son las tarjetas del backlog.

| Nivel | Qué es | Ejemplo |
|---|---|---|
| 0 | El proyecto | Prometheus POC |
| 1 | Rama (pilar) | 2. AI Mentor |
| 2 | Épica (funcionalidad) | M7 Pantalla de ajuste |
| 3 | Historia de usuario | M7.1 Como docente, quiero ajustar el mentor... |
| 4 | Tarea | [F] Pantalla generada a partir de la ficha |

- **Prioridad:** **Must** (Indispensable); **Should** (Importante); **Could** (Deseable). Si falta tiempo, se recorta de abajo hacia arriba.
- **Etiquetas de tarea:** `[B]` Backend, `[F]` Frontend, `[IA]` IA, `[D]` Docs, `[C]` Contenido.
- **Responsables:** Antonio lidera Cursos y Plataforma; Osvaldo lidera AI Mentor. Ambos trabajan de punta a punta (backend + frontend) en lo que lideran, y Antonio apoya en AI Mentor si tiene tiempo.
- **Semana:** ver el calendario (sección 4).

## 3. El árbol

```
Prometheus POC (demo con DataPulse)
├── 1. Cursos (Antonio)
│   ├── Base: C1 Modelo de contenido [Must] → C2 Catálogo [Must]
│   ├── Experiencia del estudiante: C3 Visor de lecciones [Must] → C4 Progreso [Must] → C5 Examen [Should] → C6 Practicar lo aprendido [Should]
│   └── Contenido: C7 Contenido real [Must]
├── 2. AI Mentor (Osvaldo, líder)
│   ├── Contrato: M1 Ficha del escenario (contrato) [Must]
│   ├── Motor de la llamada: M3 Constructor de instrucciones [Must] → M4 Llamada de voz [Must] → M5 Modos coach y simulación [Must] → M6 Debrief [Must]
│   ├── Herramientas del docente: M2 Escenarios precargados [Must] → M7 Pantalla de ajuste (estilo RPG) [Must] → M8 Asistente de creación [Should]
│   └── Transversal: M9 Seguridad [Must]
└── 3. Plataforma y demo (Antonio, con apoyo de Osvaldo)
    ├── Integración: P1 Landing con datos reales [Must] · P2 Vistas por rol [Must] · P3 Datos de demo [Must]
    ├── Presentación: P4 Guion de la demo [Must] → P5 Plan B [Must] → P6 Video simulado con IA [Could]
    └── Transversal: P7 Documentación [Must]
```

Dentro de cada grupo, `→` indica el orden sugerido de construcción y `·` indica piezas independientes.

## 4. Calendario

| Semana | Fechas | Enfoque | Entregables |
|---|---|---|---|
| S0 | 18 al 21 dic | Arranque y contrato | Onboarding de Osvaldo (clonar y correr el repo). Ficha del escenario (M1) en pareja. Modelo de contenido (C1). Primer contacto con OpenAI Realtime. |
| S1 | 22 al 28 dic | Cimientos (Navidad 24 y 25) | Catálogo de cursos (C2). Llamada de voz mínima con el restaurante fijo (M4) y constructor de instrucciones v1 (M3). |
| S2 | 29 dic al 4 ene | Lo esencial (Año Nuevo 31 y 1) | Visor de lecciones y progreso (C3, C4). Escenarios precargados, modos coach y simulación, medidor (M2, M5). |
| S3 | 5 al 11 ene | Completar el flujo | Examen y "Practicar lo aprendido" (C5, C6). Debrief y pantalla de ajuste (M6, M7). Landing con datos reales y vistas por rol (P1, P2). |
| S4 | 12 al 16 ene | Cierre | Asistente de creación (M8) y seguridad (M9). Contenido real (C7), datos de demo (P3), guion (P4). Congelar funcionalidades el 14 de enero; 15 y 16, solo errores. |
| Colchón | 19 al 23 ene | Ensayo | Sin funcionalidades nuevas: errores, ensayos del guion, video de respaldo (P5) y, si da tiempo, el video simulado con IA (P6). |

## 5. Rama 1: Cursos

**Responsable:** Antonio. **Objetivo:** DataPulse y Anáhuac como proveedores, con cursos reales que se pueden estudiar de punta a punta: lecciones, examen, progreso y el puente hacia el AI Mentor.

### C1 Modelo de contenido

**Prioridad:** Must (Indispensable) · **Semana:** S0 · **Responsable:** Antonio

**C1.1.** Como equipo, queremos el modelo proveedor → curso → módulo → lección, para cargar cursos reales desde el admin.

- [ ] `[B]` App `courses` con Provider, Course, Module y Lesson; lección con orden y tipo (lectura, video, vocabulario, gramática, práctica con IA, examen)
- [ ] `[B]` Migraciones y admin de Django para cargar contenido
- [ ] `[D]` `domains/content.md` y spec 002 (`spec.md`, `plan.md`, `tasks.md`)

*Aceptación:* Desde el admin se crea un curso con módulos y lecciones ordenadas.

### C2 Catálogo

**Prioridad:** Must (Indispensable) · **Semana:** S1 · **Responsable:** Antonio

**C2.1.** Como estudiante, quiero ver los proveedores (DataPulse, Anáhuac) y sus cursos, para elegir qué estudiar.

- [ ] `[B]` `GET /api/providers/` y `GET /api/courses/?provider=`
- [ ] `[F]` Página de proveedor con sus cursos; "Mis cursos" del landing con datos reales

*Aceptación:* Desde el landing, clic en DataPulse muestra sus cursos reales.

**C2.2.** Como estudiante, quiero ver el detalle de un curso con su temario (módulos y lecciones).

- [ ] `[B]` `GET /api/courses/{slug}/` con módulos y lecciones
- [ ] `[F]` Página de detalle del curso con el temario

*Aceptación:* El temario muestra módulos y lecciones en orden, con su tipo.

### C3 Visor de lecciones

**Prioridad:** Must (Indispensable) · **Semana:** S2 · **Responsable:** Antonio

**C3.1.** Como estudiante, quiero leer una lección con texto enriquecido e imágenes, y moverme a la anterior o la siguiente.

- [ ] `[B]` Contenido de la lección en Markdown
- [ ] `[F]` Render seguro de Markdown; navegación anterior / siguiente

*Aceptación:* Una lección de vocabulario se ve con formato, tablas e imágenes.

**C3.2.** Como estudiante, quiero ver un video dentro de la lección.

- [ ] `[B]` Campo de URL de video por lección
- [ ] `[F]` Reproductor embebido

*Aceptación:* El video se reproduce dentro de la lección.

### C4 Progreso

**Prioridad:** Must (Indispensable) · **Semana:** S2 · **Responsable:** Antonio

**C4.1.** Como estudiante, quiero marcar lecciones como completadas y ver mi avance en cada curso.

- [ ] `[B]` Modelo LessonProgress; `POST` para completar; porcentaje por curso en la API
- [ ] `[F]` Botón "Marcar como completada"; barras de progreso del landing con datos reales

*Aceptación:* Completar una lección sube el porcentaje del curso en el landing.

### C5 Examen

**Prioridad:** Should (Importante) · **Semana:** S3 · **Responsable:** Antonio

**C5.1.** Como estudiante, quiero responder un examen al final de un módulo y ver mi calificación.

- [ ] `[B]` Modelos Quiz, Question, Choice y Attempt; calificación en el servidor; mínimo aprobatorio
- [ ] `[F]` Página del examen y pantalla de resultados
- [ ] `[B]` El examen aprobado cuenta para el progreso

*Aceptación:* Un examen de opción múltiple se califica y se guarda el intento.

### C6 Practicar lo aprendido

**Prioridad:** Should (Importante) · **Semana:** S3 · **Responsable:** Antonio

**C6.1.** Como estudiante, al terminar una sección quiero un botón que me lleve a practicar con el AI Mentor lo que acabo de aprender.

- [ ] `[B]` Lección de tipo "práctica con IA" ligada a un escenario
- [ ] `[F]` Botón "Practicar lo aprendido" que abre el escenario

*Aceptación:* Desde la última lección del curso de inglés se abre el escenario del restaurante. Depende de M2.

### C7 Contenido real

**Prioridad:** Must (Indispensable) · **Semana:** S4 · **Responsable:** Antonio

**C7.1.** Como equipo, queremos cursos reales cargados para que DataPulse vea la funcionalidad en vivo.

- [ ] `[C]` 1 o 2 cursos de DataPulse con pocas lecciones reales
- [ ] `[C]` 1 curso de Anáhuac
- [ ] `[C]` Curso puente de inglés: vocabulario → gramática → escritura → práctica oral con el AI Mentor
- [ ] `[C]` Preguntas de examen

*Aceptación:* Todo el contenido de la demo está cargado y revisado.

## 6. Rama 2: AI Mentor

**Responsable:** Osvaldo, líder. **Objetivo:** El experto diseña, la IA interpreta: escenarios precargados y creados por el docente, ajustables como la hoja de un personaje de RPG, jugables por voz en modo coach y simulación, con debrief al final.

### M1 Ficha del escenario (contrato)

**Prioridad:** Must (Indispensable) · **Semana:** S0 · **Responsable:** Ambos

**M1.1.** Como equipo, queremos definir la ficha del escenario (ajustes generales + rasgos del escenario) como el contrato único que usan el asistente, la pantalla de ajuste, el constructor de instrucciones y el debrief.

- [ ] `[IA]` Esquema de la ficha con rangos, valores por defecto y límites (ver la sección de la ficha)
- [ ] `[B]` Validación en el backend (serializer o esquema)
- [ ] `[D]` `domains/practice.md`, spec 003 y ADR 011 (instrucciones por configuración)

*Aceptación:* Las fichas del restaurante y del hospital validan contra el esquema.

### M2 Escenarios precargados

**Prioridad:** Must (Indispensable) · **Semana:** S2 · **Responsable:** Osvaldo

**M2.1.** Como estudiante, quiero practicar el restaurante y el hospital, cada uno en modo coach y en modo simulación.

- [ ] `[B]` App `ai_mentor` con el modelo Scenario (ficha validada)
- [ ] `[B]` `GET /api/scenarios/` y detalle; carga inicial de los 2 escenarios
- [ ] `[F]` Sección AI Mentor del landing con datos reales y página del escenario

*Aceptación:* Los 2 escenarios aparecen en el landing y abren su página.

### M3 Constructor de instrucciones

**Prioridad:** Must (Indispensable) · **Semana:** S1 · **Responsable:** Osvaldo

**M3.1.** Como sistema, quiero convertir la ficha en las instrucciones del modelo, para que el docente nunca tenga que escribir un prompt.

- [ ] `[IA]` Plantillas por modo; cada ajuste se traduce a instrucciones concretas
- [ ] `[IA]` Techo de seguridad aplicado en código, no en la ficha
- [ ] `[B]` Pruebas unitarias del constructor

*Aceptación:* La misma ficha con paciencia 2 y con paciencia 9 produce instrucciones distintas y válidas.

### M4 Llamada de voz

**Prioridad:** Must (Indispensable) · **Semana:** S1 · **Responsable:** Osvaldo

**M4.1.** Como estudiante, quiero hablar por voz con el mentor en tiempo real.

- [ ] `[B]` `POST /api/scenarios/{id}/sessions/`: crea la sesión y la llave efímera de OpenAI Realtime con las instrucciones
- [ ] `[F]` Conexión WebRTC del navegador, micrófono, indicador de "escuchando", colgar
- [ ] `[B]` Duración máxima (3 a 5 minutos); guardar la transcripción
- [ ] `[D]` ADR 010: OpenAI Realtime como proveedor de voz del POC

*Aceptación:* Una llamada de 3 minutos funciona de punta a punta y queda su transcripción.

### M5 Modos coach y simulación

**Prioridad:** Must (Indispensable) · **Semana:** S2 · **Responsable:** Osvaldo

**M5.1.** Como estudiante en modo coach, quiero que el mentor me corrija con el estilo que eligió el docente.

- [ ] `[IA]` Comportamiento por estilo: reformulación, explícita, elicitación, pista, aclaración
- [ ] `[IA]` Frecuencia de corrección según la ficha

*Aceptación:* Con el estilo "reformulación", el mentor corrige sin detener la conversación.

**M5.2.** Como estudiante en modo simulación, quiero presión realista y un medidor de consecuencias (paciencia, confianza) que termine la sesión si llega a cero.

- [ ] `[IA]` Llamada de función para actualizar el medidor, con motivo
- [ ] `[F]` Medidor visible durante la llamada
- [ ] `[B]` Fin de sesión al llegar a cero

*Aceptación:* Ignorar al médico de urgencias baja su paciencia y la sesión termina en cero.

### M6 Debrief

**Prioridad:** Must (Indispensable) · **Semana:** S3 · **Responsable:** Osvaldo

**M6.1.** Como estudiante, al terminar quiero un debrief estructurado (reacciones → análisis → resumen) basado en los objetivos del docente.

- [ ] `[IA]` Llamada de texto con transcripción + objetivos → salida estructurada
- [ ] `[F]` Pantalla de debrief
- [ ] `[B]` Guardar el resultado de la sesión

*Aceptación:* El debrief menciona qué objetivos se cumplieron y qué hacer distinto.

### M7 Pantalla de ajuste (estilo RPG)

**Prioridad:** Must (Indispensable) · **Semana:** S3 · **Responsable:** Osvaldo

**M7.1.** Como docente, quiero ajustar el mentor con controles visuales (como la hoja de un personaje de RPG) y guardar el escenario.

- [ ] `[F]` Pantalla generada a partir de la ficha: sliders, selectores y objetivos
- [ ] `[B]` Guardar con validación; solo el rol `teacher` puede editar

*Aceptación:* Cambiar la paciencia del mesero y guardar cambia su comportamiento en la siguiente llamada.

### M8 Asistente de creación

**Prioridad:** Should (Importante) · **Semana:** S4 · **Responsable:** Osvaldo

**M8.1.** Como docente, quiero describir un escenario en 500 caracteres y que la IA arme la ficha, para después ajustarla y publicarla.

- [ ] `[B]` Revisión de contenido del texto del docente
- [ ] `[IA]` Modelo de texto con salida estructurada que llena la ficha (no un prompt libre)
- [ ] `[B]` Validar el resultado contra el esquema de la ficha
- [ ] `[F]` Asistente: texto → vista previa → pantalla de ajuste (M7) → publicar
- [ ] `[D]` ADR 012: el asistente genera una ficha, no un prompt

*Aceptación:* "Testigo de un choque, llegan los paramédicos" produce una ficha válida y jugable.

### M9 Seguridad

**Prioridad:** Must (Indispensable) · **Semana:** S4 · **Responsable:** Osvaldo

**M9.1.** Como plataforma, queremos que ningún escenario cruce la línea: duro sí, abusivo nunca.

- [ ] `[IA]` Techo de intensidad y reglas fijas en todas las instrucciones
- [ ] `[B]` Revisión del texto libre del docente
- [ ] `[IA]` Prueba con escenarios límite

*Aceptación:* Un docente no puede configurar un personaje abusivo, ni por ajustes ni por texto.

## 7. Rama 3: Plataforma y demo

**Responsable:** Antonio, con apoyo de Osvaldo. **Objetivo:** Que todo funcione junto y que la presentación salga bien aunque algo falle.

### P1 Landing con datos reales

**Prioridad:** Must (Indispensable) · **Semana:** S3 · **Responsable:** Antonio

**P1.1.** Como estudiante, quiero que el landing muestre mis cursos, mi progreso y los escenarios reales.

- [ ] `[F]` Reemplazar `mocks.ts` por llamadas a la API, sin cambiar los componentes
- [ ] `[B]` Estadísticas: calculadas donde haya datos, simuladas donde no

*Aceptación:* El landing de la demo usa datos de la base de datos.

### P2 Vistas por rol

**Prioridad:** Must (Indispensable) · **Semana:** S3 · **Responsable:** Antonio

**P2.1.** Como docente, quiero ver las herramientas para crear y ajustar escenarios; como estudiante, solo practicar.

- [ ] `[B]` Corregir que `createsuperuser` no asigna roles (tarea T018 de la spec 001)
- [ ] `[F]` Mostrar u ocultar acciones según el rol; guardia de rutas para docentes

*Aceptación:* El usuario docente ve "Crear escenario"; el estudiante no.

### P3 Datos de demo

**Prioridad:** Must (Indispensable) · **Semana:** S4 · **Responsable:** Antonio

**P3.1.** Como equipo, queremos reconstruir la base de la demo con un solo comando.

- [ ] `[B]` Comando de Django que carga proveedores, cursos, escenarios y usuarios de demo (docente y estudiante)

*Aceptación:* En una base vacía, un comando deja todo listo para la demo.

### P4 Guion de la demo

**Prioridad:** Must (Indispensable) · **Semana:** S4 · **Responsable:** Ambos

**P4.1.** Como equipo, queremos un guion con pasos, tiempos y quién presenta cada parte.

- [ ] `[D]` Guion escrito (ver la sección del guion) y 2 ensayos completos

*Aceptación:* El guion se ejecuta completo en menos de 15 minutos.

### P5 Plan B

**Prioridad:** Must (Indispensable) · **Semana:** Colchón · **Responsable:** Ambos

**P5.1.** Como equipo, queremos un video de respaldo grabado de la demo real, por si falla el internet o el proveedor.

- [ ] `[C]` Grabar la demo completa en buenas condiciones
- [ ] `[C]` Red de respaldo (datos del celular) y laptop de respaldo

*Aceptación:* Existe un video de la demo real listo para proyectar.

### P6 Video simulado con IA

**Prioridad:** Could (Deseable) · **Semana:** Colchón · **Responsable:** Osvaldo

**P6.1.** Como equipo, queremos un video corto generado con IA que muestre la visión a futuro.

- [ ] `[C]` Idea de Osvaldo; solo si sobra tiempo

*Aceptación:* Video de 1 a 2 minutos listo para proyectar.

### P7 Documentación

**Prioridad:** Must (Indispensable) · **Semana:** S0 a S4 · **Responsable:** Ambos

**P7.1.** Como equipo, queremos que la documentación acompañe al código, para defender cada decisión.

- [ ] `[D]` Specs 002 (cursos) y 003 (AI Mentor); dominios `content.md` y `practice.md`
- [ ] `[D]` ADRs 010 a 012
- [ ] `[D]` Pendientes de la spec 001: F8, borrar `accounts/views.py`, `LANGUAGE_CODE = 'es-mx'`

*Aceptación:* Cada historia terminada tiene su documentación actualizada.

## 8. La ficha del escenario (propuesta inicial)

Es el contrato de la rama 2 (épica M1): la usan el asistente, la pantalla de ajuste, el constructor de instrucciones y el debrief. Esta es la propuesta de partida; Osvaldo, como líder del AI Mentor, tiene la última palabra.

**Ajustes generales** (todos los escenarios):

| Ajuste | Control | Para qué |
|---|---|---|
| Título y contexto | Texto | Nombre del escenario y descripción de la situación (hasta 500 caracteres). |
| Idioma y nivel | Selector | Idioma de la práctica y nivel del estudiante (A1 a C2). |
| Modo | Selector | Coach o simulación (ADR 002). |
| Papel del estudiante y del mentor | Texto | Quién es cada uno: "cliente" y "mesero", "testigo" y "paramédico". |
| Objetivos | Lista (1 a 5) | Lo que el estudiante debe lograr; el debrief los evalúa. |
| Duración máxima | Slider (1 a 5 min) | Protege la atención del estudiante y los créditos. |
| Estilo de corrección | Selector (coach) | Reformulación, explícita, elicitación, pista metalingüística o aclaración. |
| Frecuencia de corrección | Slider (coach) | De "solo errores graves" a "todo". |
| Intensidad | Slider (1 a 10, con techo) | Presión general del escenario; el techo de la plataforma no se puede superar. |
| Medidor de consecuencias | Nombre + valor inicial (simulación) | Paciencia, confianza...; qué lo baja y qué pasa en cero. |

**Rasgos del escenario** (de 0 a 5 por escenario, los genera el asistente o el docente). Cada rasgo es un slider de 0 a 10 con una etiqueta en cada extremo, así la pantalla puede mostrar cualquier escenario sin código nuevo. Ejemplo del restaurante:

| Rasgo | 0 | 10 |
|---|---|---|
| Paciencia del mesero | Muy impaciente | Muy paciente |
| Clientes en la fila | Ninguno | Fila larga |
| Hora del día | Mañana | Noche (más cansancio) |
| Trato | Muy cortés | Explosivo (nunca abusivo) |

Ejemplo de ficha (forma ilustrativa, no definitiva):

```json
{
  "title": "Pedir en un restaurante lleno",
  "context": "Un restaurante en la noche, lleno, con el mesero cansado.",
  "language": "en",
  "level": "A2",
  "mode": "simulation",
  "student_role": "Cliente",
  "mentor_role": "Mesero",
  "objectives": ["Pedir un platillo", "Preguntar por un ingrediente", "Pedir la cuenta"],
  "max_minutes": 4,
  "intensity": 6,
  "meter": { "name": "Paciencia", "initial": 70 },
  "traits": [
    { "name": "Clientes en la fila", "min_label": "Ninguno", "max_label": "Fila larga", "value": 8 },
    { "name": "Hora del día", "min_label": "Mañana", "max_label": "Noche", "value": 9 }
  ]
}
```

Reglas fijas de la plataforma, sin importar la ficha: techo absoluto de intensidad, seguridad psicológica y comportamiento adecuado para la edad. Ver [`ai-practice-feasibility.md`](ai-practice-feasibility.md) y el documento de pedagogía (coach vs. simulación) compartido con el equipo.

## 9. Guion de la demo (borrador)

| Paso | Momento | Qué se muestra | Tiempo |
|---|---|---|---|
| 1 | Entrada | Login como estudiante → landing con "Mis cursos" y "AI Mentor" con datos reales. | 1 min |
| 2 | Cursos | DataPulse → curso → lección (texto y video) → marcar como completada → el progreso sube. | 3 min |
| 3 | Examen y puente | Examen del módulo → calificación → "Practicar lo aprendido" abre el restaurante en modo coach. | 3 min |
| 4 | AI Mentor en vivo | Llamada de voz en el restaurante (coach): el mentor corrige con reformulación → debrief. | 3 min |
| 5 | El docente | Login como docente → hospital en simulación → bajar la paciencia del médico → llamada con el medidor → debrief. | 3 min |
| 6 | El momento wow | Alguien de DataPulse inventa un escenario → el asistente arma la ficha → ajuste → publicar → se practica en vivo. | 2 min |
| 7 | Cierre | Visión: espacios institucionales, marketplace y universidades aliadas. | 1 min |

## 10. Riesgos y mitigaciones

| Riesgo | Mitigación |
|---|---|
| Navidad y Año Nuevo reducen las semanas efectivas | Lo indispensable va primero; el asistente (M8) es lo único que se puede recortar sin romper la demo. |
| Antonio trabaja de lunes a viernes en sitio | Las tareas de Cursos son independientes y se pueden avanzar en tardes y fines de semana. |
| La ficha cambia a mitad del camino y rompe todo | Se define primero y en pareja (M1); cualquier cambio posterior se acuerda entre los dos. |
| Latencia o falla de internet durante la demo | Video de respaldo (P5), red de respaldo y sesiones cortas. |
| El asistente genera fichas malas | Salida estructurada + validación + el docente siempre revisa y ajusta antes de publicar. |
| Se acaban los créditos de OpenAI | Duración máxima por sesión, modelo económico para pruebas y el insignia solo en la demo. |
| Crecer el alcance ("ya que estamos...") | Congelar funcionalidades el 14 de enero; lo nuevo va a una lista para después de la demo. |

## 11. Definición de terminado

Una historia está terminada cuando:

- Cumple los criterios de aceptación de su historia.
- Funciona de punta a punta (backend + frontend), probado en local por quien lo hizo.
- Pasa typecheck, lint, formato y build en el frontend, y `manage.py check` en el backend.
- Entró a `main` por pull request revisado por la otra persona.
- Documentación actualizada (spec, dominio, ADR si aplica).

## 12. Documentos que nacen de este roadmap

| Documento | Ruta prevista |
|---|---|
| Spec 002: cursos | `specs/002-courses/` |
| Spec 003: AI Mentor | `specs/003-ai-mentor/` |
| Dominio de contenido | `domains/content.md` |
| Dominio de práctica | `domains/practice.md` |
| ADR 010: OpenAI Realtime como proveedor de voz del POC | `decisions/010-...` |
| ADR 011: instrucciones por configuración (la ficha como contrato) | `decisions/011-...` |
| ADR 012: el asistente genera una ficha, no un prompt | `decisions/012-...` |

## 13. Preguntas abiertas

- Nombre oficial del AI Mentor (por ahora es el nombre de trabajo).
- Qué curso lleva el puente "Practicar lo aprendido": se propone un curso corto de inglés que termine en el restaurante; el hospital puede cerrar un módulo de inglés médico.
- Fecha exacta de la reunión con DataPulse (entre el 16 y el 23 de enero).
- Modelo de voz: `gpt-realtime` o la versión mini (calidad en español e inglés vs. costo por minuto).
