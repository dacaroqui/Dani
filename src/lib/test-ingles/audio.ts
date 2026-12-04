/** Límite que sí cabe en una Vercel Function (el tope de la plataforma es 4.5 MB). */
export const MAX_AUDIO_ENVIO = 4 * 1024 * 1024;
export const MAX_AUDIO_SEGUNDOS = 90;
export const AUDIO_BITS_POR_SEGUNDO = 32_000;

export function mimeGrabacion(): string {
  if (typeof MediaRecorder === "undefined") return "";
  if (MediaRecorder.isTypeSupported("audio/webm;codecs=opus")) return "audio/webm;codecs=opus";
  if (MediaRecorder.isTypeSupported("audio/webm")) return "audio/webm";
  if (MediaRecorder.isTypeSupported("audio/mp4")) return "audio/mp4";
  return "";
}

export function opcionesGrabacion(): MediaRecorderOptions {
  const mimeType = mimeGrabacion();
  const opciones: MediaRecorderOptions = {
    audioBitsPerSecond: AUDIO_BITS_POR_SEGUNDO,
    bitsPerSecond: AUDIO_BITS_POR_SEGUNDO,
  };
  if (mimeType) opciones.mimeType = mimeType;
  return opciones;
}

export function nombreArchivoAudio(type: string): string {
  if (type.includes("mp4") || type.includes("m4a") || type.includes("aac")) return "nota.m4a";
  if (type.includes("ogg")) return "nota.ogg";
  return "nota.webm";
}

export function restriccionesMicrofono(): MediaStreamConstraints {
  return {
    audio: {
      channelCount: { ideal: 1 },
      echoCancellation: { ideal: true },
      noiseSuppression: { ideal: true },
    },
  };
}

export function errorPesaDemasiado(): string {
  return "La nota de voz pesa más de lo que podemos enviar. Grábala otra vez en esta página, de 90 segundos o menos.";
}

export function mensajeErrorEnvio(response: Response, data: unknown): string {
  const codigo = codigoError(data);
  if (response.status === 413 || codigo === "FUNCTION_PAYLOAD_TOO_LARGE") {
    return errorPesaDemasiado();
  }
  if (data && typeof data === "object" && "error" in data && typeof data.error === "string" && data.error.trim()) {
    return data.error;
  }
  return "No pudimos enviar el test. Inténtalo de nuevo en un momento.";
}

function codigoError(data: unknown): string {
  if (!data || typeof data !== "object") return "";
  const error = "error" in data ? data.error : undefined;
  if (error && typeof error === "object" && "code" in error && typeof error.code === "string") {
    return error.code;
  }
  if ("code" in data && typeof data.code === "string") return data.code;
  return "";
}
