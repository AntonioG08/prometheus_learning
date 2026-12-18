# Glosario

> **Estado:** borrador · **Última actualización:** 2026-12-16

El lenguaje común del producto. Estos términos se usan igual en specs, código y conversaciones. Entre paréntesis, el nombre en el código (inglés) cuando ya existe o está previsto.

| Término | Significado |
|---|---|
| **Experto** (teacher) | Docente o especialista que diseña contenido y escenarios de práctica. En el código, el rol `teacher` |
| **Estudiante** (student) | Persona que estudia el contenido y practica. Todo usuario nuevo recibe el rol `student` |
| **Administrador** (admin) | Persona del equipo de la plataforma con permisos de gestión |
| **Rol** (role) | Permiso funcional de un usuario. Un usuario puede tener varios (un docente también es estudiante). Implementado con grupos de Django |
| **Estado de la cuenta** (status) | `ACTIVE` (activa), `INACTIVE` (dormida o desactivada por el usuario), `SUSPENDED` (decisión del staff). Solo `ACTIVE` puede iniciar sesión |
| **Curso** (course) | Conjunto ordenado de lecciones creado por un experto |
| **Lección** (lesson) | Unidad de contenido para estudiar (lectura, audio, gramática, ejercicios) |
| **Escenario de práctica** (practice scenario) | Configuración diseñada por el experto para una conversación con la IA: personaje, perfil del estudiante, tema, nivel, objetivos, modo, rúbrica y límites. Es la pieza central del producto |
| **Personaje** (persona) | El papel que interpreta la IA en un escenario: mesera con prisa, médico de urgencias, paciente |
| **Modo coach** | La IA interrumpe para corregir, dar pistas y pedir volver a intentar |
| **Modo simulación** | Sin interrupciones, con presión y consecuencias realistas; debrief al final |
| **Sesión de práctica** (practice session) | Una conversación concreta de un estudiante con un escenario |
| **Medidor de consecuencias** | Valor que cambia durante una simulación (paciencia, confianza). Si llega a cero, la sesión termina |
| **Rúbrica** (rubric) | Criterios del experto con los que se evalúa al estudiante |
| **Debrief** | Retroalimentación estructurada al final de una sesión: qué pasó, qué costó, qué hacer distinto. Basada en la rúbrica |
| **Transcripción** (transcript) | Texto de la conversación, visible para el experto |
| **Espacio institucional** | Visión a futuro: área con la identidad de una escuela o universidad dentro de la misma plataforma |
| **Marketplace** | Visión a futuro: catálogo para descubrir cursos y escenarios de distintos expertos |
