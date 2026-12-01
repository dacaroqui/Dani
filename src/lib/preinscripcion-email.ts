/**
 * Aviso de preinscripción a Dani: HTML de marca (tablas, estilos en línea)
 * y texto plano. Los datos de la persona se escapan antes de entrar al HTML.
 */
/** Colores oficiales de src/lib/brand.ts, inlined para poder renderizar el HTML sin el bundler. */
const PAPER = "#F2F2F2";
const INK = "#2E294E";
const VIOLET = "#60568B";
const LAVENDER = "#9084DA";
const GREEN = "#347356";
const MINT = "#D1F1AE";
const LINE = "#E6E3F1";

export const TALLER_NOMBRE = "Interacciones de Máximo Valor";
export const TALLER_PRECIOS = "USD 35 por sesión. USD 245 completo.";
export const LOGO_URL = "https://danijimenez.co/favicon.png";
export const SITIO_URL = "https://danijimenez.co";

export type PreinscripcionEmailInput = {
  nombre: string;
  apellido: string;
  cedula: string;
  codigo: string;
  celular: string;
  correo: string;
  espera: string;
  pago: string;
  cual: string;
  fecha?: Date;
};

export type PreinscripcionEmail = {
  subject: string;
  html: string;
  text: string;
};

const FONT = "Arial, Helvetica, sans-serif";

export function escaparHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function digitosWhatsApp(codigo: string, celular: string): string {
  return `${codigo}${celular}`.replace(/\D/g, "");
}

export function formatFechaBogota(fecha: Date): string {
  const formatted = new Intl.DateTimeFormat("es-CO", {
    timeZone: "America/Bogota",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(fecha);
  return formatted.replace(/[\u2013\u2014\u2212]/g, "-").replace(/\u00a0/g, " ");
}

function metodoPago(pago: string, cual: string): string {
  const extra = cual.trim();
  return extra ? `${pago}: ${extra}` : pago;
}

function esperarHtml(espera: string): string {
  return escaparHtml(espera).replace(/\r\n|\r|\n/g, "<br>");
}

export function correoPreinscripcion(data: PreinscripcionEmailInput): PreinscripcionEmail {
  const fecha = formatFechaBogota(data.fecha ?? new Date());
  const nombreCompleto = `${data.nombre} ${data.apellido}`.trim();
  const celularVisible = `${data.codigo} ${data.celular}`.trim();
  const wa = digitosWhatsApp(data.codigo, data.celular);
  const waUrl = wa ? `https://wa.me/${wa}` : "";
  const pago = metodoPago(data.pago, data.cual);
  const subject = `Preinscripción: ${nombreCompleto}`;
  const mailto = `mailto:${data.correo}?subject=${encodeURIComponent(`Re: ${subject}`)}`;
  const preview = `${nombreCompleto} se preinscribió a ${TALLER_NOMBRE}.`;

  const text = [
    "Nueva preinscripción",
    TALLER_NOMBRE,
    TALLER_PRECIOS,
    "",
    `Fecha: ${fecha}`,
    `Nombre: ${data.nombre}`,
    `Apellido: ${data.apellido}`,
    `Cédula: ${data.cedula}`,
    `Celular: ${celularVisible}`,
    ...(waUrl ? [`WhatsApp: ${waUrl}`] : []),
    `Correo: ${data.correo}`,
    `Método de pago: ${pago}`,
    "",
    "Qué espera del taller:",
    data.espera,
    "",
    `Responder a ${data.nombre}: ${mailto}`,
    "",
    "Aviso automático de danijimenez.co.",
    "Los mismos datos quedaron en la hoja de preinscripciones.",
  ].join("\n");

  const html = plantillaHtml({
    preview,
    fecha,
    nombre: data.nombre,
    apellido: data.apellido,
    cedula: data.cedula,
    celularVisible,
    waUrl,
    correo: data.correo,
    mailto,
    pago,
    espera: data.espera,
  });

  return { subject, html, text };
}

function plantillaHtml(d: {
  preview: string;
  fecha: string;
  nombre: string;
  apellido: string;
  cedula: string;
  celularVisible: string;
  waUrl: string;
  correo: string;
  mailto: string;
  pago: string;
  espera: string;
}): string {
  const paper = PAPER;
  const ink = INK;
  const violet = VIOLET;
  const lavender = LAVENDER;
  const green = GREEN;
  const mint = MINT;
  const line = LINE;
  const e = {
    preview: escaparHtml(d.preview),
    fecha: escaparHtml(d.fecha),
    nombre: escaparHtml(d.nombre),
    apellido: escaparHtml(d.apellido),
    cedula: escaparHtml(d.cedula),
    celularVisible: escaparHtml(d.celularVisible),
    correo: escaparHtml(d.correo),
    pago: escaparHtml(d.pago),
    espera: esperarHtml(d.espera),
    mailto: escaparHtml(d.mailto),
    waUrl: escaparHtml(d.waUrl),
    taller: escaparHtml(TALLER_NOMBRE),
    precios: escaparHtml(TALLER_PRECIOS),
    logo: escaparHtml(LOGO_URL),
    sitio: escaparHtml(SITIO_URL),
  };

  const celularCelda = d.waUrl
    ? `<a href="${e.waUrl}" style="color:${green};text-decoration:underline;">${e.celularVisible}</a>`
    : e.celularVisible;

  const correoCelda = `<a href="mailto:${e.correo}" style="color:${green};text-decoration:underline;">${e.correo}</a>`;

  const preheaderPad = "&#847;&zwnj;&nbsp;".repeat(30);
  void preheaderPad;

  const cardHtml = `<table role="presentation" class="card" cellpadding="0" cellspacing="0" border="0" width="100%" style="width:100%;background-color:${paper};border:1px solid ${line};border-left:4px solid ${violet};">
                ${fila("Fecha", e.fecha, line, ink, violet, true)}
                ${fila("Nombre", e.nombre, line, ink, violet, true)}
                ${fila("Apellido", e.apellido, line, ink, violet, true)}
                ${fila("Cédula", e.cedula, line, ink, violet, true)}
                ${fila("Celular", celularCelda, line, ink, violet, true)}
                ${fila("Correo", correoCelda, line, ink, violet, true)}
                ${fila("Método de pago", e.pago, line, ink, violet, false)}
                <tr>
                  <td style="padding:16px 20px 20px 20px;">
                    <p class="label" style="margin:0 0 8px 0;font-family:${FONT};font-size:11px;font-weight:bold;letter-spacing:0.16em;text-transform:uppercase;color:${violet};">Qué espera del taller</p>
                    <p class="value" style="margin:0;font-family:${FONT};font-size:15px;line-height:1.55;color:${ink};">${e.espera}</p>
                  </td>
                </tr>
              </table>`;

  return envolverCorreoMarca({
    preview: d.preview,
    htmlTitle: `Nueva preinscripción: ${d.nombre} ${d.apellido}`,
    kicker: "Nueva preinscripción",
    heading: TALLER_NOMBRE,
    sub: TALLER_PRECIOS,
    cardHtml,
    ctaHref: d.mailto,
    ctaLabel: `Responder a ${d.nombre}`,
    pies: [
      `Aviso automático de <a href="${e.sitio}" style="color:${violet};text-decoration:underline;">danijimenez.co</a>.`,
      "Los mismos datos quedaron en la hoja de preinscripciones.",
    ],
  });
}

export function envolverCorreoMarca(m: {
  preview: string;
  htmlTitle: string;
  kicker: string;
  heading: string;
  sub?: string;
  cardHtml: string;
  ctaHref: string;
  ctaLabel: string;
  pies: string[];
}): string {
  const paper = PAPER;
  const ink = INK;
  const violet = VIOLET;
  const lavender = LAVENDER;
  const green = GREEN;
  const mint = MINT;
  const line = LINE;
  const preview = escaparHtml(m.preview);
  const htmlTitle = escaparHtml(m.htmlTitle);
  const kicker = escaparHtml(m.kicker);
  const heading = escaparHtml(m.heading);
  const sub = m.sub ? escaparHtml(m.sub) : "";
  const ctaHref = escaparHtml(m.ctaHref);
  const ctaLabel = escaparHtml(m.ctaLabel);
  const preheaderPad = "&#847;&zwnj;&nbsp;".repeat(30);
  const pies = m.pies
    .map(
      (pie) =>
        `<p class="muted" style="margin:0 0 6px 0;font-family:${FONT};font-size:12px;line-height:1.5;color:${violet};">${pie}</p>`,
    )
    .join("\n              ");
  const subHtml = sub
    ? `<p class="muted" style="margin:0;font-family:${FONT};font-size:14px;line-height:1.5;color:${violet};">${sub}</p>`
    : "";

  return `<!DOCTYPE html>
<html lang="es" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <meta name="x-apple-disable-message-reformatting">
  <meta name="color-scheme" content="light only">
  <meta name="supported-color-schemes" content="light">
  <title>${htmlTitle}</title>
  <!--[if mso]>
  <noscript>
    <xml>
      <o:OfficeDocumentSettings>
        <o:PixelsPerInch>96</o:PixelsPerInch>
      </o:OfficeDocumentSettings>
    </xml>
  </noscript>
  <style>table,td,a,span{font-family:Arial,Helvetica,sans-serif !important;}</style>
  <![endif]-->
  <style>
    :root { color-scheme: light only; supported-color-schemes: light; }
    body, table, td, a { -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
    table, td { mso-table-lspace: 0pt; mso-table-rspace: 0pt; }
    img { -ms-interpolation-mode: bicubic; border: 0; outline: none; text-decoration: none; }
    body { margin: 0; padding: 0; width: 100% !important; }
    @media (prefers-color-scheme: dark) {
      body, .body-bg, .wrap, .card, .field, .foot { background-color: ${paper} !important; }
      .ink, .title, .value { color: ${ink} !important; }
      .muted, .eyebrow, .label { color: ${violet} !important; }
      .btn, .btn a { background-color: ${green} !important; color: ${paper} !important; }
    }
  </style>
</head>
<body class="body-bg" style="margin:0;padding:0;background-color:${paper};width:100%;">
  <div style="display:none;font-size:1px;color:${paper};line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;">
    ${preview} ${preheaderPad}
  </div>
  <table role="presentation" class="body-bg" cellpadding="0" cellspacing="0" border="0" width="100%" style="background-color:${paper};margin:0;padding:0;width:100%;">
    <tr>
      <td align="center" style="padding:24px 16px;">
        <table role="presentation" class="wrap" cellpadding="0" cellspacing="0" border="0" width="600" style="width:100%;max-width:600px;background-color:#ffffff;border:1px solid ${line};">
          <tr>
            <td style="padding:0;font-size:0;line-height:0;">
              <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">
                <tr>
                  <td width="70%" height="6" style="background-color:${violet};font-size:0;line-height:0;height:6px;">&nbsp;</td>
                  <td width="30%" height="6" style="background-color:${lavender};font-size:0;line-height:0;height:6px;">&nbsp;</td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:28px 36px 20px 36px;background-color:#ffffff;">
              <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td valign="middle" style="padding:0 12px 0 0;">
                    <a href="${escaparHtml(SITIO_URL)}" style="text-decoration:none;">
                      <img src="${escaparHtml(LOGO_URL)}" width="36" height="36" alt="Dani Jiménez" style="display:block;width:36px;height:36px;border:0;">
                    </a>
                  </td>
                  <td valign="middle" style="font-family:${FONT};font-size:13px;font-weight:bold;letter-spacing:0.22em;text-transform:uppercase;color:${ink};">
                    <a href="${escaparHtml(SITIO_URL)}" style="color:${ink};text-decoration:none;">Dani Jiménez</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:0 36px 8px 36px;background-color:#ffffff;">
              <p class="eyebrow" style="margin:0 0 8px 0;font-family:${FONT};font-size:11px;font-weight:bold;letter-spacing:0.22em;text-transform:uppercase;color:${violet};">${kicker}</p>
              <h1 class="title" style="margin:0 0 8px 0;font-family:${FONT};font-size:26px;line-height:1.25;font-weight:bold;color:${ink};">${heading}</h1>
              ${subHtml}
            </td>
          </tr>
          <tr>
            <td style="padding:24px 36px 8px 36px;background-color:#ffffff;">
              ${m.cardHtml}
            </td>
          </tr>
          <tr>
            <td align="center" style="padding:28px 36px 8px 36px;background-color:#ffffff;">
              <table role="presentation" class="btn" cellpadding="0" cellspacing="0" border="0" align="center" style="margin:0 auto;">
                <tr>
                  <td align="center" bgcolor="${green}" style="background-color:${green};border-radius:2px;">
                    <a href="${ctaHref}" style="display:inline-block;padding:14px 28px;font-family:${FONT};font-size:15px;font-weight:bold;line-height:1.2;color:${paper};text-decoration:none;border-radius:2px;">${ctaLabel}</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td class="foot" style="padding:24px 36px 32px 36px;background-color:#ffffff;">
              ${pies}
            </td>
          </tr>
          <tr>
            <td style="padding:0;font-size:0;line-height:0;background-color:${mint};height:4px;">&nbsp;</td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export function fila(
  label: string,
  valueHtml: string,
  line: string,
  ink: string,
  violet: string,
  conLinea: boolean,
): string {
  const border = conLinea ? `border-bottom:1px solid ${line};` : "";
  return `<tr>
                  <td class="field" style="padding:0;${border}">
                    <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">
                      <tr>
                        <td width="150" valign="top" style="width:150px;padding:14px 12px 14px 20px;font-family:${FONT};font-size:11px;font-weight:bold;letter-spacing:0.14em;text-transform:uppercase;color:${violet};">${escaparHtml(label)}</td>
                        <td valign="top" class="value" style="padding:14px 20px 14px 8px;font-family:${FONT};font-size:15px;line-height:1.45;color:${ink};">${valueHtml}</td>
                      </tr>
                    </table>
                  </td>
                </tr>`;
}
