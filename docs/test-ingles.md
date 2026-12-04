# Test diagnóstico de inglés

Ruta: `/ingles/test`. `/test-ingles` redirige ahí. El botón «Test diagnóstico» de Interactions in English y la tarjeta de Próximas abren esa ruta.

La clave de respuestas vive solo en `src/routes/api/test-ingles.ts`. No la importes desde un componente. Los enunciados, las lecturas, el título y las instrucciones son el banco original. La clave no cambió.

## Nota de voz y tamaño

El front envía la nota como archivo en un `FormData` (`POST /api/test-ingles`), no como base64 en JSON. El servidor sí convierte el audio a base64 para adjuntarlo al correo de Dani por Resend.

Las Vercel Functions rechazan un cuerpo mayor a 4.5 MB con `413 FUNCTION_PAYLOAD_TOO_LARGE` antes de entrar al handler. El tope anterior de 10 MB en la interfaz quedaba por encima de ese límite: una grabación de 70 a 90 segundos en Chrome, si el navegador usa un bitrate alto (Opus puede llegar a ~510 kbps), puede superar 4.5 MB y el envío falla sin que el test avance.

Por eso la grabación se hace en mono a 32 kbps (unos 0.45 MB en 90 s, holgado bajo el tope) y el envío se corta en 4 MB, con un mensaje claro y sin jerga. No hace falta una variable de entorno nueva.

Si más adelante se quisiera aceptar archivos más pesados sin comprimir, habría que habilitar Vercel Blob (o subir a Drive desde el Apps Script) y eso sí pide un store y una env var (`BLOB_READ_WRITE_TOKEN`). No está hecho aquí.

## Variables

Las mismas de la preinscripción, más Moonshot:

- `RESEND_API_KEY`: si falta, el test igual devuelve el resultado y no se cae. No sale correo.
- `RESEND_FROM`: opcional. Si falta, el remitente es `Dani Jiménez <preinscripcion@danijimenez.co>`.
- `GOOGLE_SHEETS_WEBHOOK_URL`: opcional. Si está, se anexa una fila con datos y resultado. La fila no incluye el audio.
- `MOONSHOT_API_KEY`: califica la transcripción de la nota de voz. Moonshot no acepta audio. Si falta o falla, las partes 1 a 3 sí se califican y el correo a Dani dice que la voz queda para revisión humana.
- `MOONSHOT_MODEL`: opcional. Si falta, el modelo es `kimi-k3`. Base URL `https://api.moonshot.ai/v1`.

## Qué no evalúa la IA

La nota de voz se adjunta al correo de Dani. La IA solo lee la transcripción. No hay evaluación de pronunciación.
