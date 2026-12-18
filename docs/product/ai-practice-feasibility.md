# Factibilidad de la llamada de práctica con IA

> **Estado:** borrador · **Última actualización:** 2026-12-16 · **Autor:** Antonio Gómez Ruiz

**Pregunta:** ¿se puede construir para el POC la llamada de práctica (una conversación por voz entre el estudiante y un avatar configurado por el experto) sin infraestructura compleja y con poco presupuesto?

**Respuesta:** sí, y no hace falta simularla. La conversación por voz en tiempo real hoy se renta por minuto. Lo que hace especial a Prometheus (el experto diseñando el escenario) es lógica propia y cuesta casi nada.

**Presupuesto aprobado:** hasta **USD 100** para construir y presentar la demo.

> Los precios y modelos cambian muy rápido. Las cifras de abajo se revisaron entre el 12 y el 15 de diciembre de 2026: **verifica los precios vigentes antes de comprometerte con un proveedor**. El ADR de proveedor se escribirá con números medidos en el spike, no con estas estimaciones.

---

## 1. Cuánto cuesta

Dos proveedores serios ofrecen **APIs de voz a voz** (speech-to-speech): entra la voz del estudiante, el modelo responde con voz, con tiempos naturales y la posibilidad de interrumpir.

### Google: Gemini Live API

- Gemini 3.8 Live: alrededor de **USD 0.005 por minuto de audio de entrada** y **USD 0.018 por minuto de audio de salida** (nivel de pago).
- Cobra el audio que escucha, **incluidos los silencios**, y no tiene caché de audio.
- Hay un **nivel gratuito**, pero según la propia tabla de precios de Google, lo que se usa en ese nivel **sirve para mejorar sus productos**. El nivel de pago requiere un prepago de USD 5.
- Google retira modelos Live con frecuencia.

### OpenAI: Realtime API

Precio por millón de tokens de audio (entrada / salida), convertido a minutos con una referencia aproximada de **600 tokens por minuto de voz del usuario** y **1,200 por minuto de voz del asistente**:

| Modelo | Audio por 1M tokens (entrada / salida) | Aproximado por minuto (entrada / salida) |
|---|---|---|
| GPT-Realtime-2.1 mini | USD 10 / USD 20 | USD 0.006 / USD 0.024 |
| gpt-realtime / Realtime-2 (insignia) | USD 32 / USD 64 | USD 0.019 / USD 0.077 |

### Qué significa para Prometheus

| Escenario | Costo estimado |
|---|---|
| Una llamada de 5 minutos con modelos económicos | USD 0.07 a 0.15 |
| Una llamada de 5 minutos con modelos insignia | USD 0.30 a 0.50 |
| Una reunión de demo con 10 llamadas de 5 minutos | Menos de USD 5 |
| Todas las pruebas mientras se construye | Probablemente menos de USD 30 |

Dinero de POC, no de infraestructura.

### Dos advertencias

1. **Nivel gratuito = solo datos de demo.** Lo que se habla en el nivel gratuito puede usarlo el proveedor. Sirve para probar con escenarios ficticios, **nunca con voces de estudiantes reales** (constitución, art. 8). Usuarios reales requieren nivel de pago.
2. **Proveedores y modelos cambian.** El motor de práctica debe usar **puertos y adaptadores** ([ADR 005](../decisions/005-pragmatic-hexagonal-backend.md)): cambiar de proveedor = escribir un adaptador nuevo, no reescribir.

---

## 2. Opciones, de gratis a impresionante

| Nivel | Cómo | Costo | Experiencia |
|---|---|---|---|
| **0: todo gratis** | Web Speech API del navegador (voz a texto) + voces del navegador (texto a voz) + un LLM de texto en nivel gratuito | USD 0 | Funciona, pero por turnos ("presiona, habla, espera") y con voces robóticas. Sobre todo en Chrome, que envía el audio a un servidor para reconocerlo |
| **1: recomendado** | API de voz a voz en tiempo real. El navegador se conecta directo con un **token de corta duración que crea nuestro backend de Django**, así la llave de la API nunca llega al navegador | Centavos por minuto | Voz natural, interrupciones, reacciona al tono. **Este es el "wow"** |
| **2: una cara** | Avatar animado sencillo (SVG/CSS) que mueve la boca con el volumen del audio | USD 0 | Se siente como "llamada". Los avatares fotorrealistas son caros: fuera del POC |

**Seguro de la demo:** grabar un video corto de una buena llamada, por si falla el internet del lugar durante la presentación.

---

## 3. Dónde está el trabajo real (y el "wow" real)

La voz se renta. Lo que construimos es lo que la hace Prometheus:

1. **Del escenario a las instrucciones:** convertir la configuración del experto (personaje, nivel, tema, objetivos, modo, estilo de corrección, intensidad) en las instrucciones de la IA. **El corazón del producto.**
2. **Medidor de consecuencias:** estas APIs permiten **llamar funciones**, así que el médico de urgencias puede invocar algo como `update_patience(-15, "no preguntó el historial médico")`, y nuestro código decide cuándo termina la sesión.
3. **Debrief:** después de la llamada, una petición de texto normal (barata) lee la transcripción y la rúbrica del experto y escribe la retroalimentación. El personaje no se evalúa a sí mismo.
4. **Vista del experto:** transcripción y resultados.

### Riesgos honestos (lo que el POC debe medir)

- Latencia con conexiones de internet malas.
- Que la IA se salga del personaje o hable por encima del nivel del estudiante.
- Exactitud en escenarios médicos.

---

## 4. Plan recomendado

**Spike de la llamada de práctica** (tiempo acotado, unos días), lo antes posible porque es la pieza de mayor riesgo:

- Una página, un escenario fijo: el restaurante francés, en modo **coach** y **simulación**.
- Probar **Gemini Live y OpenAI Realtime lado a lado**: latencia, calidad en español, inglés y francés, y **costo real por minuto**.
- Los resultados se convierten en el **ADR de proveedor**, con números reales en lugar de opiniones.

**Por qué primero un spike:** si la llamada es increíble, lo demás (catálogo, cursos) es trabajo web normal. Si algo nos sorprende, lo sabemos temprano, cuando cambiar de rumbo es barato.

---

## Fuentes

- [Google: precios de la API de Gemini](https://ai.google.dev/gemini-api/docs/pricing)
- [OpenAI: costos de la Realtime API](https://developers.openai.com/api/docs/guides/realtime-costs)
- [OpenAI: modelo gpt-realtime-mini](https://developers.openai.com/api/docs/models/gpt-realtime-mini)
- [MDN: Web Speech API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API/Using_the_Web_Speech_API)
