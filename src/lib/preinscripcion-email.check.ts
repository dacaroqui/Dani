import {
  correoPreinscripcion,
  digitosWhatsApp,
  escaparHtml,
  formatFechaBogota,
  TALLER_PRECIOS,
} from "./preinscripcion-email.ts";

function assert(cond: boolean, msg: string) {
  if (!cond) throw new Error(msg);
}

assert(
  escaparHtml(`<script>alert("x")</script> & 'y'`) ===
    "&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt; &amp; &#39;y&#39;",
  "escape html",
);
assert(digitosWhatsApp("+57", "300-123-4567") === "573001234567", "wa digits");
assert(digitosWhatsApp("+57", "3001234567") === "573001234567", "wa already clean");

const muestra = correoPreinscripcion({
  nombre: "Ana <b>X</b>",
  apellido: "Pérez & Co",
  cedula: "12345",
  codigo: "+57",
  celular: "3001234567",
  correo: "ana@example.com",
  espera: "Quiero practicar.\nSegunda línea <img>",
  pago: "Otro",
  cual: "NEQUI",
  fecha: new Date("2026-11-28T19:14:00-05:00"),
});

assert(muestra.subject === "Preinscripción: Ana <b>X</b> Pérez & Co", "subject raw");
assert(muestra.html.includes("&lt;b&gt;X&lt;/b&gt;"), "html escapes nombre");
assert(muestra.html.includes("Pérez &amp; Co"), "html escapes apellido");
assert(!muestra.html.includes("<b>X</b>"), "raw tags stay out of html");
assert(muestra.html.includes("Segunda línea &lt;img&gt;"), "html escapes espera");
assert(muestra.html.includes("<br>"), "line breaks become br");
assert(muestra.html.includes("https://wa.me/573001234567"), "wa link");
assert(muestra.html.includes("mailto:ana@example.com"), "mailto correo");
assert(muestra.html.includes("Responder a Ana &lt;b&gt;X&lt;/b&gt;"), "button label escaped");
assert(muestra.html.includes("Otro: NEQUI"), "pago con cual");
assert(muestra.html.includes("Nueva preinscripción"), "title");
assert(muestra.html.includes("Interacciones de Máximo Valor"), "taller");
// Los precios se pueden cambiar en TALLER_PRECIOS sin tocar esta prueba.
assert(TALLER_PRECIOS.trim().length > 0, "precios vacíos");
assert(muestra.html.includes(escaparHtml(TALLER_PRECIOS)), "el correo debe mostrar TALLER_PRECIOS");
assert(muestra.html.includes("https://danijimenez.co/favicon.png"), "logo png");
assert(!muestra.html.includes("—") && !muestra.text.includes("—"), "sin raya em");
assert(muestra.text.includes("WhatsApp: https://wa.me/573001234567"), "text wa");
assert(muestra.text.includes("Qué espera del taller:"), "text label");
assert(muestra.text.includes("Método de pago: Otro: NEQUI"), "text pago");
assert(formatFechaBogota(new Date("2026-11-28T19:14:00-05:00")).includes("2026"), "fecha año");
assert(formatFechaBogota(new Date("2026-11-28T19:14:00-05:00")).includes("noviembre"), "fecha mes");

console.log("preinscripcion-email.check ok");
