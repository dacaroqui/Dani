import { CONTACT_EMAIL } from "@/content";
import {
  SITIO_URL,
  escaparHtml,
  envolverCorreoMarca,
  fila,
  formatFechaBogota,
  type PreinscripcionEmail,
} from "@/lib/preinscripcion-email";
import {
  indicativoPais,
  nombrePais,
  nombrePerfil,
  type LeadDeformacion,
} from "@/lib/lead-deformacion";

const VIOLET = "#60568B";
const GREEN = "#347356";
const INK = "#2E294E";
const LINE = "#E6E3F1";

export function correoLeadDeformacion(
  data: LeadDeformacion,
  fecha: Date = new Date(),
): PreinscripcionEmail {
  const cuando = formatFechaBogota(fecha);
  const codigo = indicativoPais(data.pais);
  const celularVisible = `${codigo} ${data.telefono}`.trim();
  const wa = `${codigo}${data.telefono}`.replace(/\D/g, "");
  const waUrl = wa ? `https://wa.me/${wa}` : "";
  const perfil = nombrePerfil(data.perfil);
  const subject = `Test de deformación: ${data.nombre} (${perfil})`;
  const mailto = `mailto:${data.correo}?subject=${encodeURIComponent(`Re: ${subject}`)}`;
  const puntajes = `Arquitecto ${data.puntajes.arquitecto}, Salvavidas ${data.puntajes.salvavidas}, Técnico ${data.puntajes.tecnico}`;
  const respuestasTexto = data.respuestas
    .map((item) => `${item.numero}. ${item.letra}. ${item.texto}`)
    .join("\n");

  const text = [
    "Nuevo resultado del test de deformación",
    perfil,
    "",
    `Fecha: ${cuando}`,
    `Nombre: ${data.nombre}`,
    `Correo: ${data.correo}`,
    `País: ${nombrePais(data.pais)}`,
    `Celular: ${celularVisible}`,
    ...(waUrl ? [`WhatsApp: ${waUrl}`] : []),
    `Resultado: ${perfil}`,
    `Puntajes: ${puntajes}`,
    "",
    "Respuestas:",
    respuestasTexto,
    "",
    `Responder a ${data.nombre}: ${mailto}`,
    "",
    "Aviso automático de danijimenez.co.",
    "Los mismos datos quedaron en la hoja del test de deformación.",
  ].join("\n");

  const paper = "#F2F2F2";
  const violet = VIOLET;
  const ink = INK;
  const line = LINE;
  const green = GREEN;
  const correoCelda = `<a href="mailto:${escaparHtml(data.correo)}" style="color:${green};text-decoration:underline;">${escaparHtml(data.correo)}</a>`;
  const celularCelda = waUrl
    ? `<a href="${escaparHtml(waUrl)}" style="color:${green};text-decoration:underline;">${escaparHtml(celularVisible)}</a>`
    : escaparHtml(celularVisible);
  const respuestasHtml = data.respuestas
    .map(
      (item) =>
        `<p style="margin:0 0 10px 0;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.5;color:${ink};"><strong>${item.numero}. ${escaparHtml(item.letra)}.</strong> ${escaparHtml(item.texto)}</p>`,
    )
    .join("");

  const cardHtml = `<table role="presentation" class="card" cellpadding="0" cellspacing="0" border="0" width="100%" style="width:100%;background-color:${paper};border:1px solid ${line};border-left:4px solid ${violet};">
                ${fila("Fecha", escaparHtml(cuando), line, ink, violet, true)}
                ${fila("Nombre", escaparHtml(data.nombre), line, ink, violet, true)}
                ${fila("Correo", correoCelda, line, ink, violet, true)}
                ${fila("País", escaparHtml(nombrePais(data.pais)), line, ink, violet, true)}
                ${fila("Celular", celularCelda, line, ink, violet, true)}
                ${fila("Resultado", escaparHtml(perfil), line, ink, violet, true)}
                ${fila("Puntajes", escaparHtml(puntajes), line, ink, violet, false)}
                <tr>
                  <td style="padding:16px 20px 20px 20px;">
                    <p class="label" style="margin:0 0 8px 0;font-family:Arial,Helvetica,sans-serif;font-size:11px;font-weight:bold;letter-spacing:0.16em;text-transform:uppercase;color:${violet};">Respuestas</p>
                    ${respuestasHtml}
                  </td>
                </tr>
              </table>`;

  const html = envolverCorreoMarca({
    preview: `${data.nombre} obtuvo ${perfil} en el test de deformación.`,
    htmlTitle: subject,
    kicker: "Test de deformación",
    heading: perfil,
    sub: "Resultado del autodiagnóstico de 12 preguntas.",
    cardHtml,
    ctaHref: mailto,
    ctaLabel: `Responder a ${data.nombre}`,
    pies: [
      `Aviso automático de <a href="${escaparHtml(SITIO_URL)}" style="color:${violet};text-decoration:underline;">danijimenez.co</a>.`,
      "Los mismos datos quedaron en la hoja del test de deformación.",
    ],
  });

  return { subject, html, text };
}

export const DESTINO_LEAD = CONTACT_EMAIL;
export const REMITENTE_POR_DEFECTO = "Dani Jiménez <hola@danijimenez.co>";
