# Test diagnóstico de inglés

Ruta: `/ingles/test`. `/test-ingles` redirige ahí. El botón «Test diagnóstico» de Interactions in English y la tarjeta de Próximas abren esa ruta.

La clave de respuestas vive solo en `src/routes/api/test-ingles.ts`. No la importes desde un componente. Las 28 preguntas se redactaron para esa clave y para los temas de cada número, porque el repositorio no traía un banco aprobado. La pregunta de opinión está tal como se pidió. Si llega el banco original, se reemplazan los enunciados sin mover la clave.

## Variables

Las mismas de la preinscripción, más Moonshot:

- `RESEND_API_KEY`: si falta, el test igual devuelve el resultado y no se cae. No sale correo.
- `RESEND_FROM`: opcional. Si falta, el remitente es `Dani Jiménez <preinscripcion@danijimenez.co>`.
- `GOOGLE_SHEETS_WEBHOOK_URL`: opcional. Si está, se anexa una fila con datos y resultado.
- `MOONSHOT_API_KEY`: califica la transcripción de la nota de voz. Moonshot no acepta audio. Si falta o falla, las partes 1 a 3 sí se califican y el correo a Dani dice que la voz queda para revisión humana.
- `MOONSHOT_MODEL`: opcional. Si falta, el modelo es `kimi-k3`. Base URL `https://api.moonshot.ai/v1`.

## Qué no evalúa la IA

La nota de voz se adjunta al correo de Dani. La IA solo lee la transcripción. No hay evaluación de pronunciación.
