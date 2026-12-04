import { createFileRoute } from "@tanstack/react-router";
import { filaHoja, validarLead } from "@/lib/lead-deformacion";
import { DESTINO_LEAD, REMITENTE_POR_DEFECTO, correoLeadDeformacion } from "@/lib/lead-deformacion-email";

export const Route = createFileRoute("/api/lead")({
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

        const parsed = validarLead(raw);
        if (!parsed.ok) return json({ ok: false, error: parsed.error }, 400);

        // El resultado ya se muestra en el front aunque esto falle.
        // La hoja es el registro principal; el correo es el aviso a Dani.
        const [hoja, email] = await Promise.all([
          anexarHoja(parsed.data),
          enviarCorreo(parsed.data),
        ]);
        if (!email.ok) console.error("Correo lead deformación", email.error);
        if (!hoja && !email.ok) {
          return json(
            {
              ok: false,
              error: "No pudimos guardar el resultado. El test igual quedó en tu pantalla.",
            },
            502,
          );
        }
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

async function enviarCorreo(
  data: Parameters<typeof correoLeadDeformacion>[0],
): Promise<{ ok: true } | { ok: false; error: string }> {
  const key = env("RESEND_API_KEY");
  if (!key) return { ok: false, error: "RESEND_API_KEY no configurada." };

  const from = env("RESEND_FROM") ?? REMITENTE_POR_DEFECTO;
  const correo = correoLeadDeformacion(data);
  let response: Response;
  try {
    response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [DESTINO_LEAD],
        reply_to: data.correo,
        subject: correo.subject,
        html: correo.html,
        text: correo.text,
      }),
    });
  } catch (error) {
    return { ok: false, error: `Resend: ${String(error)}` };
  }

  if (!response.ok) {
    return { ok: false, error: `Resend ${response.status}: ${await response.text()}` };
  }
  return { ok: true };
}

async function anexarHoja(data: Parameters<typeof filaHoja>[0]): Promise<boolean> {
  const url = env("GOOGLE_SHEETS_WEBHOOK_URL");
  if (!url) {
    console.error("Hoja lead deformación", "GOOGLE_SHEETS_WEBHOOK_URL no configurada.");
    return false;
  }
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(filaHoja(data)),
    });
    const body = await response.text();
    if (!response.ok) {
      console.error("Hoja lead deformación", response.status, body);
      return false;
    }
    try {
      const parsed = JSON.parse(body) as { ok?: unknown };
      if (parsed && parsed.ok === false) {
        console.error("Hoja lead deformación", body);
        return false;
      }
    } catch {
      // Respuesta no JSON con 200: se da por guardada.
    }
    return true;
  } catch (error) {
    console.error("Hoja lead deformación", error);
    return false;
  }
}
