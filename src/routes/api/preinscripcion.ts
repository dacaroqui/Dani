import { createFileRoute } from "@tanstack/react-router";

const PAGOS = ["Transferencia", "PayPal", "Global66", "Otro"] as const;
const DESTINO = "djimenez@factos.com.co";

type Pago = (typeof PAGOS)[number];

type Preinscripcion = {
  nombre: string;
  apellido: string;
  cedula: string;
  codigo: string;
  celular: string;
  correo: string;
  espera: string;
  pago: Pago;
  cual: string;
};

export const Route = createFileRoute("/api/preinscripcion")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let raw: unknown;
        try {
          raw = await request.json();
        } catch {
          return json({ ok: false, error: "No pudimos leer el formulario." }, 400);
        }

        if (honeypotLleno(raw)) return json({ ok: true });

        const parsed = validar(raw);
        if (!parsed.ok) return json({ ok: false, error: parsed.error }, 400);

        const email = await enviarCorreo(parsed.data);
        if (!email.ok) return json({ ok: false, error: email.error }, 502);

        await anexarHoja(parsed.data);
        return json({ ok: true });
      },
    },
  },
});

function json(body: { ok: boolean; error?: string }, status = 200) {
  return Response.json(body, { status });
}

function env(name: string): string | undefined {
  const value = process.env[name];
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

function honeypotLleno(raw: unknown): boolean {
  if (!raw || typeof raw !== "object") return false;
  const sitio = (raw as { sitio?: unknown }).sitio;
  return typeof sitio === "string" && sitio.trim().length > 0;
}

function validar(raw: unknown): { ok: true; data: Preinscripcion } | { ok: false; error: string } {
  if (!raw || typeof raw !== "object") return { ok: false, error: "Faltan datos del formulario." };
  const body = raw as Record<string, unknown>;
  const nombre = texto(body["nombre"], 80);
  const apellido = texto(body["apellido"], 80);
  const cedula = texto(body["cedula"], 15).replace(/\s+/g, "");
  const codigo = texto(body["codigo"], 8);
  const celular = texto(body["celular"], 20).replace(/[^\d]/g, "");
  const correo = texto(body["correo"], 120);
  const espera = texto(body["espera"], 2000, true);
  const pago = texto(body["pago"], 40);
  const cual = texto(body["cual"], 80);

  if (!nombre) return { ok: false, error: "Escribe tu nombre." };
  if (!apellido) return { ok: false, error: "Escribe tu apellido." };
  if (!/^[A-Za-z0-9]{5,15}$/.test(cedula)) {
    return { ok: false, error: "Escribe tu documento: entre 5 y 15 letras o números." };
  }
  if (!/^\+\d{1,4}$/.test(codigo) || celular.length < 6) {
    return { ok: false, error: "Escribe tu celular con el código del país." };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
    return { ok: false, error: "Revisa el correo: parece incompleto." };
  }
  if (!espera) return { ok: false, error: "Cuéntanos qué esperas del programa." };
  if (!PAGOS.includes(pago as Pago)) {
    return { ok: false, error: "Elige cómo prefieres pagar." };
  }
  if (pago === "Otro" && !cual) {
    return { ok: false, error: "Cuéntanos cuál método de pago prefieres." };
  }

  return {
    ok: true,
    data: { nombre, apellido, cedula, codigo, celular, correo, espera, pago: pago as Pago, cual },
  };
}

function texto(value: unknown, max: number, keepBreaks = false): string {
  if (typeof value !== "string") return "";
  const trimmed = value.trim().slice(0, max);
  return keepBreaks ? trimmed.replace(/[ \t]+/g, " ") : trimmed.replace(/\s+/g, " ");
}

async function enviarCorreo(
  data: Preinscripcion,
): Promise<{ ok: true } | { ok: false; error: string }> {
  const key = env("RESEND_API_KEY");
  if (!key) {
    return {
      ok: false,
      error: "Ahora no podemos recibir la preinscripción. Escríbenos a hola@danijimenez.com.",
    };
  }

  const from = env("RESEND_FROM") ?? "Dani Jiménez <preinscripcion@danijimenez.co>";
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [DESTINO],
      reply_to: data.correo,
      subject: `Preinscripción: ${data.nombre} ${data.apellido}`,
      text: [
        "Preinscripción al Programa Interacciones de Máximo Valor",
        "",
        `Nombre: ${data.nombre}`,
        `Apellido: ${data.apellido}`,
        `Cédula: ${data.cedula}`,
        `Celular: ${data.codigo} ${data.celular}`,
        `Correo: ${data.correo}`,
        `Método de pago: ${data.pago}`,
        ...(data.cual ? [`Cuál: ${data.cual}`] : []),
        "",
        "Qué espera del programa:",
        data.espera,
        "",
        `Enviado: ${new Date().toISOString()}`,
      ].join("\n"),
    }),
  });

  if (!response.ok) {
    console.error("Resend", response.status, await response.text());
    return {
      ok: false,
      error: "No pudimos enviar la preinscripción. Inténtalo de nuevo en un momento.",
    };
  }
  return { ok: true };
}

async function anexarHoja(data: Preinscripcion) {
  const url = env("GOOGLE_SHEETS_WEBHOOK_URL");
  if (!url) return;
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        timestamp: new Date().toISOString(),
        nombre: data.nombre,
        apellido: data.apellido,
        cedula: data.cedula,
        codigo: data.codigo,
        celular: data.celular,
        correo: data.correo,
        espera: data.espera,
        pago: data.pago,
        cual: data.cual,
      }),
    });
    if (!response.ok) console.error("Hoja", response.status, await response.text());
  } catch (error) {
    console.error("Hoja", error);
  }
}
