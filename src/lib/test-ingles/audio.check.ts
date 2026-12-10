import {
  AUDIO_BITS_POR_SEGUNDO,
  MAX_AUDIO_ENVIO,
  errorPesaDemasiado,
  mensajeErrorEnvio,
  nombreArchivoAudio,
} from "./audio";

function ok(cond: unknown, msg: string) {
  if (!cond) throw new Error(msg);
}

ok(MAX_AUDIO_ENVIO === 4 * 1024 * 1024, "el tope de envío debe quedar bajo los 4.5 MB de Vercel");
ok(AUDIO_BITS_POR_SEGUNDO === 32_000, "opus mono 32 kbps");
ok(nombreArchivoAudio("audio/webm;codecs=opus") === "nota-audio.weba", "webm se nombra como audio");
ok(nombreArchivoAudio("audio/mp4") === "nota.m4a", "mp4");

const pesa = errorPesaDemasiado();
ok(!pesa.includes("—") && !pesa.includes("–"), "sin guiones largos");
ok(!/413|payload|function|MB|Vercel/i.test(pesa), "sin jerga");

const r413 = new Response("{}", { status: 413 });
ok(mensajeErrorEnvio(r413, {}) === pesa, "413 usa el mensaje útil");
ok(
  mensajeErrorEnvio(new Response("{}", { status: 413 }), {
    error: { code: "FUNCTION_PAYLOAD_TOO_LARGE", message: "Request body too large" },
  }) === pesa,
  "código de Vercel",
);
ok(
  mensajeErrorEnvio(new Response("{}", { status: 400 }), { ok: false, error: "Escribe tu nombre." }) ===
    "Escribe tu nombre.",
  "respeta el error del servidor",
);
ok(
  mensajeErrorEnvio(new Response("{}", { status: 500 }), { error: { code: "X", message: "boom" } }).includes(
    "Inténtalo de nuevo",
  ),
  "objeto de error no se muestra crudo",
);

// 90 s a 32 kbps cabe holgado
const noventa = (AUDIO_BITS_POR_SEGUNDO / 8) * 90;
ok(noventa < MAX_AUDIO_ENVIO / 4, "90 s a 32 kbps debe quedar muy por debajo del tope");

console.log("audio.check ok");

import { clasificarAdjuntoAudio } from "./audio";
import { readFileSync } from "node:fs";

const mp4 = new Uint8Array(readFileSync("/tmp/chrome-mp4.m4a"));
const webm = new Uint8Array(readFileSync("/tmp/sample.webm"));
const ogg = new Uint8Array(readFileSync("/tmp/sample.ogg"));
ok(clasificarAdjuntoAudio(mp4).filename === "nota.m4a" && clasificarAdjuntoAudio(mp4).contentType === "audio/mp4", "mp4 es audio/mp4");
ok(clasificarAdjuntoAudio(webm).filename === "nota-audio.weba" && clasificarAdjuntoAudio(webm).contentType === "audio/webm", "webm se etiqueta audio");
ok(clasificarAdjuntoAudio(ogg).filename === "nota.ogg" && clasificarAdjuntoAudio(ogg).contentType === "audio/ogg", "ogg");
ok(nombreArchivoAudio("audio/mp4;codecs=opus") === "nota.m4a", "nombre mp4");
console.log("adjunto.check ok");
