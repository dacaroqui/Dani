# Aviso del test de deformación

Cuando alguien termina el test en `/test-deformado`, el front envía `POST /api/lead` con nombre, correo, país, teléfono, perfil, puntajes y las 12 respuestas. El resultado se muestra igual si este aviso falla.

Usa las mismas variables que la preinscripción y el test de inglés: `RESEND_API_KEY`, `RESEND_FROM` (si falta, el remitente es `Dani Jiménez <hola@danijimenez.co>`) y `GOOGLE_SHEETS_WEBHOOK_URL`. No hace falta agregar variables nuevas.

El correo va a `djimenez@factos.com.co`, con reply-to de la persona, y reutiliza la plantilla de marca del aviso de preinscripción.

## Hoja

El webhook ya recibe un campo `tipo`. Hay que actualizar el Apps Script para enrutar:

- `tipo === "test-deformacion"`: pestaña `Test deformación`.
- `tipo === "test-ingles"`: pestaña `Test inglés`.
- el resto: pestaña `Preinscripciones`.

Encabezados de `Test deformación`: `timestamp`, `nombre`, `correo`, `pais`, `codigo`, `celular`, `perfil`, `perfilClave`, `arquitecto`, `salvavidas`, `tecnico`, `respuestas`.

Ejemplo de script combinado:

```javascript
function doPost(e) {
  var data = JSON.parse(e.postData.contents);
  var libro = SpreadsheetApp.getActiveSpreadsheet();
  var tipo = data.tipo || "preinscripcion";
  if (tipo === "test-deformacion") {
    var hoja = libro.getSheetByName("Test deformación");
    hoja.appendRow([
      data.timestamp || new Date().toISOString(),
      data.nombre || "",
      data.correo || "",
      data.pais || "",
      data.codigo || "",
      data.celular || "",
      data.perfil || "",
      data.perfilClave || "",
      data.arquitecto || "",
      data.salvavidas || "",
      data.tecnico || "",
      data.respuestas || "",
    ]);
  } else if (tipo === "test-ingles") {
    var ingles = libro.getSheetByName("Test inglés");
    ingles.appendRow([
      data.timestamp || new Date().toISOString(),
      data.nombre || "",
      data.apellido || "",
      data.codigo || "",
      data.celular || "",
      data.correo || "",
      data.pais || "",
      data.objetivo || "",
      data.voz || "",
      data.total || "",
      data.nivel || "",
      data.transcript || "",
      data.sustento || "",
    ]);
  } else {
    var pre = libro.getSheetByName("Preinscripciones");
    pre.appendRow([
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
  }
  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(
    ContentService.MimeType.JSON,
  );
}
```

Crea las pestañas y los encabezados antes de publicar. Cada vez que cambies el script, crea una implementación nueva; la URL anterior no toma el código nuevo.
