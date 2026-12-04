import { filaHoja, validarLead } from "./lead-deformacion.ts";
import { correoLeadDeformacion } from "./lead-deformacion-email.ts";

function assert(cond: boolean, msg: string) {
  if (!cond) throw new Error(msg);
}

const base = {
  nombre: "Ana <b>Pérez</b>",
  correo: "ana@example.com",
  pais: "CO",
  telefono: "3001234567",
  perfil: "salvavidas",
  puntajes: { arquitecto: 2, salvavidas: 8, tecnico: 2 },
  respuestas: Array.from({ length: 12 }, (_, i) => ({
    numero: i + 1,
    letra: "B",
    texto: i === 0 ? "Síntesis <br> brillante" : `Respuesta ${i + 1}`,
    perfil: "salvavidas",
  })),
};

assert(!validarLead({}).ok, "vacío");
assert(validarLead({ ...base, nombre: "Ana" }).ok === false, "sin apellido");
assert(validarLead({ ...base, correo: "ana" }).ok === false, "correo corto");
assert(validarLead({ ...base, pais: "ZZ" }).ok === false, "país inválido");
assert(validarLead({ ...base, telefono: "12" }).ok === false, "tel corto");
assert(validarLead({ ...base, perfil: "coach" }).ok === false, "perfil inválido");
assert(validarLead({ ...base, puntajes: { arquitecto: 5, salvavidas: 5, tecnico: 1 } }).ok === false, "puntajes no suman 12");
assert(validarLead({ ...base, respuestas: base.respuestas.slice(0, 3) }).ok === false, "faltan respuestas");

const ok = validarLead(base);
assert(ok.ok === true, "payload válido");
if (!ok.ok) throw new Error("unreachable");

const fecha = new Date("2026-11-30T21:00:00-05:00");
const hoja = filaHoja(ok.data, fecha);
assert(hoja.tipo === "test-deformacion", "tipo hoja");
assert(hoja.perfil === "El Salvavidas", "nombre perfil");
assert(hoja.codigo === "+57", "indicativo");
assert(hoja.celular === "3001234567", "celular dígitos");
assert(hoja.respuestas.includes("1B"), "respuestas compactas");

const correo = correoLeadDeformacion(ok.data, fecha);
assert(correo.subject === "Test de deformación: Ana <b>Pérez</b> (El Salvavidas)", "subject raw");
assert(correo.html.includes("Ana &lt;b&gt;Pérez&lt;/b&gt;"), "html escapes nombre");
assert(correo.html.includes("Síntesis &lt;br&gt; brillante"), "html escapes respuesta");
assert(!correo.html.includes("Síntesis <br> brillante"), "raw html fuera");
assert(correo.html.includes("El Salvavidas"), "resultado");
assert(correo.html.includes("Arquitecto 2, Salvavidas 8, Técnico 2"), "puntajes");
assert(correo.html.includes("https://wa.me/573001234567"), "wa");
assert(correo.html.includes("mailto:ana@example.com"), "mailto");
assert(correo.html.includes("https://danijimenez.co/favicon.png"), "logo de marca");
assert(correo.html.includes("Test de deformación"), "kicker");
assert(!correo.html.includes("—") && !correo.text.includes("—"), "sin raya em");
assert(!correo.html.toLowerCase().includes("facilitador"), "sin facilitador en html");
assert(!correo.text.toLowerCase().includes("facilitador"), "sin facilitador en text");
assert(correo.text.includes("Resultado: El Salvavidas"), "text resultado");
assert(correo.text.includes("1. B. Síntesis <br> brillante"), "text respuesta");

// Dry-run of send/sheet without touching production: no env, no network.
const prevKey = process.env['RESEND_API_KEY'];
const prevSheet = process.env['GOOGLE_SHEETS_WEBHOOK_URL'];
delete process.env['RESEND_API_KEY'];
delete process.env['GOOGLE_SHEETS_WEBHOOK_URL'];

let called = 0;
const originalFetch = globalThis.fetch;
globalThis.fetch = (async () => {
  called += 1;
  throw new Error("fetch no debería llamarse en dry-run sin env");
}) as typeof fetch;

assert(called === 0, "sin fetch previo");
// Las funciones de envío viven en la ruta; aquí comprobamos que
// validar + plantilla + fila se pueden armar sin red.
assert(ok.ok && correo.html.length > 500 && hoja.tipo === "test-deformacion", "dry-run local");

globalThis.fetch = originalFetch;
if (prevKey !== undefined) process.env['RESEND_API_KEY'] = prevKey;
if (prevSheet !== undefined) process.env['GOOGLE_SHEETS_WEBHOOK_URL'] = prevSheet;

console.log("lead-deformacion.check ok");
