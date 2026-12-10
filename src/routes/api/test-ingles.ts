import { createFileRoute } from "@tanstack/react-router";
import { clasificarAdjuntoAudio } from "@/lib/test-ingles/audio";
import { PREGUNTAS } from "@/lib/test-ingles/preguntas";

const DESTINO = "djimenez@factos.com.co";
const MAX_AUDIO = 4 * 1024 * 1024;

type Letra = "a" | "b" | "c" | "d";

const CLAVE: Record<number, Letra> = {
  1: "c",
  2: "b",
  3: "b",
  4: "c",
  5: "b",
  6: "c",
  7: "b",
  8: "c",
  9: "b",
  10: "b",
  11: "b",
  12: "c",
  13: "c",
  14: "b",
  15: "b",
  16: "a",
  17: "b",
  18: "b",
  19: "b",
  20: "b",
  21: "b",
  22: "c",
  23: "b",
  24: "b",
  25: "c",
  26: "b",
  27: "b",
  28: "c",
};

const TEMAS: Record<number, string> = {
  1: "present perfect con since",
  2: "segundo condicional",
  3: "pasiva presente",
  4: "pregunta indirecta",
  5: "look forward to + -ing",
  6: "relativo",
  7: "don't have to vs mustn't",
  8: "past perfect",
  9: "comparativos",
  10: "be used to + -ing",
  11: "despite",
  12: "tercer condicional",
  13: "pasiva impersonal con infinitivo perfecto",
  14: "inversión con not only",
  15: "would rather + pasado",
  16: "modal de deducción en pasado",
  17: "conectores de tiempo o condición",
  18: "it's high time + pasado",
  19: "detalle",
  20: "verdadero según el texto",
  21: "vocabulario en contexto",
  22: "inferencia",
  23: "idea citada",
  24: "propósito",
  25: "argumento",
  26: "detalle",
  27: "vocabulario en contexto",
  28: "recomendación",
};

type Envio = {
  nombre: string;
  apellido: string;
  codigo: string;
  celular: string;
  correo: string;
  pais: string;
  respuestas: Record<number, Letra>;
  transcript: string;
  transcriptSource: "speech" | "typed";
  durationSec: number;
};

type Criterios = {
  postura: number;
  gramatica: number;
  vocabulario: number;
  coherencia: number;
  sustento: string;
};

export const Route = createFileRoute("/api/test-ingles")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const length = Number(request.headers.get("content-length") ?? "");
          if (Number.isFinite(length) && length > MAX_AUDIO + 256 * 1024) {
            return json(
              {
                ok: false,
                error:
                  "La nota de voz pesa más de lo que podemos enviar. Grábala otra vez en esta página, de 90 segundos o menos.",
              },
              413,
            );
          }

          let form: FormData;
          try {
            form = await request.formData();
          } catch (error) {
            console.error("test-ingles formData", error);
            return json({ ok: false, error: "No pudimos leer el envío." }, 400);
          }
          if (texto(form.get("sitio"), 200)) return json({ ok: true });

          const audio = form.get("audio");
          if (!(audio instanceof File)) {
            return json({ ok: false, error: "Falta la nota de voz." }, 400);
          }
          if (audio.size > MAX_AUDIO) {
            return json(
              {
                ok: false,
                error:
                  "La nota de voz pesa más de lo que podemos enviar. Grábala otra vez en esta página, de 90 segundos o menos.",
              },
              413,
            );
          }

          const parsed = validar(form.get("payload"));
          if (!parsed.ok) return json({ ok: false, error: parsed.error }, 400);

          const resultado = await calificar(parsed.data);
          const correo = await enviarCorreos(parsed.data, resultado, audio);
          await anexarHoja(parsed.data, resultado);
          return json({ ok: true, correo });
        } catch (error) {
          console.error("test-ingles", error);
          return json(
            { ok: false, error: "No pudimos enviar el test. Inténtalo de nuevo en un momento." },
            500,
          );
        }
      },
    },
  },
});

function json(body: unknown, status = 200) {
  return Response.json(body, { status });
}

function env(name: string): string | undefined {
  const value = process.env[name];
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

function texto(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

function validar(raw: unknown): { ok: true; data: Envio } | { ok: false; error: string } {
  let body: Record<string, unknown>;
  try {
    const parsed = JSON.parse(typeof raw === "string" ? raw : "");
    if (!parsed || typeof parsed !== "object")
      return { ok: false, error: "Faltan los datos del test." };
    body = parsed as Record<string, unknown>;
  } catch {
    return { ok: false, error: "Faltan los datos del test." };
  }

  const nombre = texto(body["nombre"], 80);
  const apellido = texto(body["apellido"], 80);
  const codigo = texto(body["codigo"], 8);
  const celular = texto(body["celular"], 20).replace(/[^\d]/g, "");
  const correo = texto(body["correo"], 120);
  const pais = texto(body["pais"], 80);
  const transcript = texto(body["transcript"], 4000);
  const marca = body["transcript_source"] ?? body["transcriptSource"];
  const source = marca === "typed" ? "typed" : marca === "speech" ? "speech" : "";
  const duration = Number(body["durationSec"]);
  const consentimiento = body["consentimiento"] === true;

  if (!consentimiento)
    return { ok: false, error: "Falta el consentimiento para evaluar tu nota y tus respuestas." };
  if (!nombre) return { ok: false, error: "Escribe tu nombre." };
  if (!apellido) return { ok: false, error: "Escribe tu apellido." };
  if (!/^\+\d{1,4}$/.test(codigo) || celular.length < 6) {
    return { ok: false, error: "Escribe tu celular con el código del país." };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo))
    return { ok: false, error: "Revisa el correo: parece incompleto." };
  if (!pais) return { ok: false, error: "Elige tu país." };
  if (source !== "speech" && source !== "typed")
    return { ok: false, error: "Falta la transcripción de tu nota." };
  if (source === "typed" && !transcript)
    return { ok: false, error: "Escribe lo que dijiste en la nota de voz." };
  if (!Number.isFinite(duration) || duration < 0)
    return { ok: false, error: "No pudimos leer la duración de la nota." };

  const respuestasRaw = body["respuestas"];
  if (!respuestasRaw || typeof respuestasRaw !== "object") {
    return { ok: false, error: "Faltan respuestas del test." };
  }
  const respuestas: Record<number, Letra> = {};
  for (let n = 1; n <= 28; n++) {
    const marca = (respuestasRaw as Record<string, unknown>)[String(n)];
    if (marca !== "a" && marca !== "b" && marca !== "c" && marca !== "d") {
      return { ok: false, error: `Falta la respuesta de la pregunta ${n}.` };
    }
    respuestas[n] = marca;
  }

  return {
    ok: true,
    data: {
      nombre,
      apellido,
      codigo,
      celular,
      correo,
      pais,
      respuestas,
      transcript,
      transcriptSource: source,
      durationSec: duration,
    },
  };
}

type Resultado = {
  objetivo: number;
  lectura: number;
  gramatica: number;
  aciertosAltos: number;
  gramaticaB2: boolean;
  voz: number | null;
  criterios: Criterios | null;
  total: number | null;
  nivel: string | null;
  siguiente: string;
  sustento: string;
  vozPendiente: boolean;
  incorrectas: { n: number; marcada: Letra; clave: Letra; tema: string }[];
  cta: { slug: "talk-to-me" | "english-interview"; label: string } | null;
};

async function calificar(data: Envio): Promise<Resultado> {
  const incorrectas: Resultado["incorrectas"] = [];
  let gramatica = 0;
  let lectura = 0;
  let aciertosAltos = 0;
  for (let n = 1; n <= 28; n++) {
    const clave = CLAVE[n];
    const marcada = data.respuestas[n];
    if (!clave || !marcada) continue;
    const bien = marcada === clave;
    if (bien && n <= 18) gramatica += 1;
    if (bien && n >= 19) lectura += 1;
    if (bien && n >= 11 && n <= 18) aciertosAltos += 1;
    if (!bien) {
      incorrectas.push({ n, marcada, clave, tema: TEMAS[n] ?? "" });
    }
  }
  const objetivo = gramatica + lectura;
  const gramaticaB2 = aciertosAltos >= 6;
  const vozLarga = data.durationSec > 90;
  const temasFallados = incorrectas.map((item) => `${item.n}. ${item.tema}`).join("; ");

  let criterios: Criterios | null = null;
  let voz: number | null = null;
  let vozPendiente = false;
  let sustento = "";

  if (vozLarga) {
    voz = 0;
    sustento = "La nota dura más de 90 segundos, así que esa parte no entra en la calificación.";
  } else {
    const ia = await evaluarVoz(data.transcript, temasFallados);
    if (!ia) {
      vozPendiente = true;
      sustento =
        "Tu gramática y tu lectura ya están calificadas. Dani revisará tu nota de voz y te escribirá con el resultado completo.";
    } else {
      criterios = ia;
      voz = ia.postura + ia.gramatica + ia.vocabulario + ia.coherencia;
      if (data.transcriptSource === "typed" && data.transcript.length > 600)
        voz = Math.max(0, voz - 1);
      sustento = ia.sustento;
    }
  }

  if (gramaticaB2) {
    sustento +=
      (sustento ? " " : "") +
      `En la gramática más exigente (preguntas 11 a 18) tuviste ${aciertosAltos} aciertos. Eso señala dominio gramatical de B2, aunque el total del test sea menor.`;
  }

  const total = voz === null ? null : objetivo + voz;
  const nivel = total === null ? null : banda(total);
  const siguiente =
    total === null
      ? ""
      : total >= 32
        ? "Siguiente paso: preparación de entrevista."
        : total >= 24
          ? "Siguiente paso: refuerzo enfocado antes de la entrevista."
          : "Siguiente paso: todavía no una entrevista. Conviene practicar en voz alta.";

  return {
    objetivo,
    lectura,
    gramatica,
    aciertosAltos,
    gramaticaB2,
    voz,
    criterios,
    total,
    nivel,
    siguiente,
    sustento,
    vozPendiente,
    incorrectas,
    cta:
      total !== null && total >= 32
        ? { slug: "english-interview", label: "Preparar la entrevista" }
        : total !== null
          ? { slug: "talk-to-me", label: "Talk to Me" }
          : null,
  };
}

function banda(total: number): string {
  if (total >= 32) return "B2: tienes potencial para una entrevista en inglés";
  if (total >= 24) return "B1 sólido: potencial con preparación previa";
  return "Por debajo de B1: aún no estás listo para una entrevista";
}

async function evaluarVoz(transcript: string, temasFallados: string): Promise<Criterios | null> {
  const key = env("MOONSHOT_API_KEY");
  if (!key || !transcript.trim()) return null;
  const model = env("MOONSHOT_MODEL") ?? "kimi-k3";
  try {
    const response = await fetch("https://api.moonshot.ai/v1/chat/completions", {
      method: "POST",
      signal: AbortSignal.timeout(25000),
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model,
        temperature: 1,
        response_format: { type: "json_object" },
        messages: [
          {
            role: "system",
            content:
              "Evalúas una transcripción de habla en inglés. No evalúas pronunciación ni audio. No penalices puntuación ni mayúsculas. Responde solo JSON.",
          },
          {
            role: "user",
            content: [
              "Pregunta: Should companies be allowed to monitor what employees do on their computers while they work from home?",
              "La persona debía dar una postura clara y al menos una razón, en inglés.",
              `Transcripción: ${transcript}`,
              `Temas del test que falló: ${temasFallados || "ninguno"}.`,
              "Devuelve JSON con postura, gramatica, vocabulario y coherencia, cada uno de 0 a 3.",
              "Postura y razón: 0 no responde, 1 postura confusa, 2 clara con razón débil, 3 clara y razón convincente.",
              "Gramática: 0 errores impiden entender, 1 frecuentes, 2 pocos con estructuras simples, 3 pocos y alguna estructura B2.",
              "Vocabulario: 0 muy básico o en español, 1 limitado y repetitivo, 2 adecuado, 3 preciso con vocabulario de negocios.",
              "Coherencia: 0 ideas sueltas, 1 conexión débil, 2 conectores básicos, 3 fluye con conectores variados.",
              "sustento: en español latino, cálido y directo, 4 a 6 frases. Di qué hizo bien, qué le falta y si está lista para una entrevista en inglés. Usa los temas fallados.",
            ].join("\n"),
          },
        ],
      }),
    });
    if (!response.ok) {
      console.error("Moonshot", response.status, await response.text());
      return null;
    }
    const payload = (await response.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const content = payload.choices?.[0]?.message?.content ?? "";
    const limpio = content.replace(/```json|```/g, "").trim();
    const data = JSON.parse(limpio) as Record<string, unknown>;
    return {
      postura: clamp(data["postura"]),
      gramatica: clamp(data["gramatica"]),
      vocabulario: clamp(data["vocabulario"]),
      coherencia: clamp(data["coherencia"]),
      sustento: texto(data["sustento"], 1200),
    };
  } catch (error) {
    console.error("Moonshot", error);
    return null;
  }
}

function clamp(value: unknown): number {
  const n = Number(value);
  if (!Number.isFinite(n)) return 0;
  return Math.max(0, Math.min(3, Math.round(n)));
}


function listarRespuestas(respuestas: Record<number, Letra>): string {
  return PREGUNTAS.map((pregunta) => {
    const marcada = respuestas[pregunta.n];
    const opcion = pregunta.options.find((item) => item.id === marcada);
    const textoOpcion = opcion ? opcion.text : "(sin respuesta)";
    return `${pregunta.n}. ${pregunta.prompt}\n   Marcó ${marcada ?? "-"}: ${textoOpcion}`;
  }).join("\n");
}

async function enviarCorreos(data: Envio, resultado: Resultado, audio: File): Promise<boolean> {
  const key = env("RESEND_API_KEY");
  if (!key) return false;
  const from = env("RESEND_FROM") ?? "Dani Jiménez <preinscripcion@danijimenez.co>";
  const audioBytes = new Uint8Array(await audio.arrayBuffer());
  const adjunto = clasificarAdjuntoAudio(audioBytes, audio.type, audio.name);
  const bytes = Buffer.from(audioBytes).toString("base64");
  const respuestasCompletas = listarRespuestas(data.respuestas);
  const incorrectas = resultado.incorrectas
    .map((item) => `${item.n}. marcó ${item.marcada}, clave ${item.clave} (${item.tema})`)
    .join("\n");
  const criterios = resultado.criterios
    ? `Postura ${resultado.criterios.postura}, gramática ${resultado.criterios.gramatica}, vocabulario ${resultado.criterios.vocabulario}, coherencia ${resultado.criterios.coherencia}`
    : resultado.vozPendiente
      ? "Voz pendiente de revisión humana. Moonshot no calificó."
      : "Voz no calificada.";

  const aDani = await enviarResend(key, {
    from,
    to: [DESTINO],
    reply_to: data.correo,
    subject: `Test de inglés: ${data.nombre} ${data.apellido}`,
    text: [
      `Nombre: ${data.nombre} ${data.apellido}`,
      `Celular: ${data.codigo} ${data.celular}`,
      `Correo: ${data.correo}`,
      `País: ${data.pais}`,
      `Gramática: ${resultado.gramatica}/18`,
      `Lectura: ${resultado.lectura}/10`,
      `Objetivo: ${resultado.objetivo}/28`,
      `Voz: ${resultado.voz === null ? "pendiente" : `${resultado.voz}/12`}`,
      `Total: ${resultado.total === null ? "pendiente" : `${resultado.total}/40`}`,
      `Nivel: ${resultado.nivel ?? "pendiente"}`,
      `Aciertos 11 a 18: ${resultado.aciertosAltos}`,
      criterios,
      "",
      "Respuestas de la persona:",
      respuestasCompletas,
      "",
      "Incorrectas:",
      incorrectas || "Ninguna",
      "",
      `Transcripción de la nota de voz (${data.transcriptSource === "speech" ? "reconocimiento de voz" : "escrita por la persona"}):`,
      data.transcript || "(vacía)",
      "",
      "Sustento:",
      resultado.sustento,
    ].join("\n"),
    attachments: [
      {
        filename: adjunto.filename,
        content: bytes,
        content_type: adjunto.contentType,
      },
    ],
  });

  await enviarResend(key, {
    from,
    to: [data.correo],
    subject: "Tu test diagnóstico de inglés",
    text: [
      `Hola ${data.nombre},`,
      "",
      "Recibimos tu test diagnóstico de inglés.",
      "Dani revisará tus respuestas y tu nota de voz, y te escribirá.",
      "",
      "Gracias.",
    ].join("\n"),
  });

  return aDani;
}

async function enviarResend(key: string, body: Record<string, unknown>): Promise<boolean> {
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (!response.ok) console.error("Resend", response.status, await response.text());
    return response.ok;
  } catch (error) {
    console.error("Resend", error);
    return false;
  }
}

async function anexarHoja(data: Envio, resultado: Resultado) {
  const url = env("GOOGLE_SHEETS_WEBHOOK_URL");
  if (!url) return;
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        tipo: "test-ingles",
        timestamp: new Date().toISOString(),
        nombre: data.nombre,
        apellido: data.apellido,
        codigo: data.codigo,
        celular: data.celular,
        correo: data.correo,
        pais: data.pais,
        objetivo: resultado.objetivo,
        voz: resultado.voz,
        total: resultado.total,
        nivel: resultado.nivel,
        transcript: data.transcript,
        sustento: resultado.sustento,
      }),
    });
    if (!response.ok) console.error("Hoja", response.status);
  } catch (error) {
    console.error("Hoja", error);
  }
}
