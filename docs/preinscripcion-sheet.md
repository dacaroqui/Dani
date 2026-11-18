# Hoja de preinscripción

El formulario de `/interacciones/programa` envía el correo con `RESEND_API_KEY`. La fila en Google Sheets es aparte: si `GOOGLE_SHEETS_WEBHOOK_URL` no está, el correo igual sale y la persona ve el mensaje de éxito.

## Variables

- `RESEND_API_KEY`: obligatoria para que el envío funcione.
- `RESEND_FROM`: opcional. Si falta, el remitente es `Dani Jiménez <preinscripcion@danijimenez.co>`. El dominio tiene que estar verificado en Resend.
- `GOOGLE_SHEETS_WEBHOOK_URL`: opcional. URL del Web App de Apps Script que termina en `/exec`.

## Apps Script

1. Crea una hoja con esta fila de encabezados en la primera fila: `timestamp`, `nombre`, `apellido`, `cedula`, `codigo`, `celular`, `correo`, `espera`, `pago`, `cual`.
2. Extensiones, Apps Script, y pega este código. El nombre de la hoja debe coincidir.

```javascript
function doPost(e) {
  var data = JSON.parse(e.postData.contents);
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Preinscripciones");
  sheet.appendRow([
    data.timestamp || new Date().toISOString(),
    data.nombre || "",
    data.apellido || "",
    data.cedula || "",
    data.codigo || "",
    data.celular || "",
    data.correo || "",
    data.espera || "",
    data.pago || "",
    data.cual || "",
  ]);
  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(
    ContentService.MimeType.JSON,
  );
}
```

3. Implementar, Nueva implementación, Aplicación web.
4. Ejecutar como: yo. Quién tiene acceso: cualquier persona.
5. Copia la URL que termina en `/exec` y guárdala en Vercel como `GOOGLE_SHEETS_WEBHOOK_URL` (Production y Preview).
6. Cada vez que cambies el script, crea una implementación nueva. La URL anterior no toma el código nuevo.
