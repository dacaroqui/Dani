/** Límite que sí cabe en una Vercel Function (el tope de la plataforma es 4.5 MB). */
export const MAX_AUDIO_ENVIO = 4 * 1024 * 1024;
export const MAX_AUDIO_SEGUNDOS = 90;
export const AUDIO_BITS_POR_SEGUNDO = 32_000;

export function mimeGrabacion(): string {
  if (typeof MediaRecorder === "undefined") return "";
  // MP4 primero: Gmail y Apple Mail tratan .webm como video aunque solo tenga audio.
  if (MediaRecorder.isTypeSupported("audio/mp4")) return "audio/mp4";
  if (MediaRecorder.isTypeSupported("audio/ogg;codecs=opus")) return "audio/ogg;codecs=opus";
  if (MediaRecorder.isTypeSupported("audio/webm;codecs=opus")) return "audio/webm;codecs=opus";
  if (MediaRecorder.isTypeSupported("audio/webm")) return "audio/webm";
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
  const t = type.toLowerCase();
  if (t.includes("mp4") || t.includes("m4a") || t.includes("aac")) return "nota.m4a";
  if (t.includes("ogg")) return "nota.ogg";
  if (t.includes("wav")) return "nota.wav";
  if (t.includes("mpeg") || t.includes("mp3")) return "nota.mp3";
  if (t.includes("webm")) return "nota-audio.weba";
  return "nota.m4a";
}

export type AdjuntoAudio = { filename: string; contentType: string };

/** Clasifica por los bytes del archivo, no por el nombre que mandó el navegador. */
export function clasificarAdjuntoAudio(bytes: Uint8Array, declaredType = "", declaredName = ""): AdjuntoAudio {
  if (esMp4(bytes)) return { filename: "nota.m4a", contentType: "audio/mp4" };
  if (esOgg(bytes)) return { filename: "nota.ogg", contentType: "audio/ogg" };
  if (esWav(bytes)) return { filename: "nota.wav", contentType: "audio/wav" };
  if (esMp3(bytes)) return { filename: "nota.mp3", contentType: "audio/mpeg" };
  if (esWebm(bytes)) return { filename: "nota-audio.weba", contentType: "audio/webm" };

  const hint = `${declaredType} ${declaredName}`.toLowerCase();
  if (hint.includes("mp4") || hint.includes("m4a") || hint.includes("aac")) {
    return { filename: "nota.m4a", contentType: "audio/mp4" };
  }
  if (hint.includes("ogg")) return { filename: "nota.ogg", contentType: "audio/ogg" };
  if (hint.includes("wav")) return { filename: "nota.wav", contentType: "audio/wav" };
  if (hint.includes("mpeg") || hint.includes("mp3")) return { filename: "nota.mp3", contentType: "audio/mpeg" };
  return { filename: "nota-audio.weba", contentType: "audio/webm" };
}

function esMp4(bytes: Uint8Array): boolean {
  return bytes.length >= 8 && ascii(bytes, 4, 8) === "ftyp";
}

function esOgg(bytes: Uint8Array): boolean {
  return bytes.length >= 4 && ascii(bytes, 0, 4) === "OggS";
}

function esWav(bytes: Uint8Array): boolean {
  return bytes.length >= 12 && ascii(bytes, 0, 4) === "RIFF" && ascii(bytes, 8, 12) === "WAVE";
}

function esMp3(bytes: Uint8Array): boolean {
  if (bytes.length >= 3 && ascii(bytes, 0, 3) === "ID3") return true;
  return bytes.length >= 2 && bytes[0] === 0xff && ((bytes[1] ?? 0) & 0xe0) === 0xe0;
}

function esWebm(bytes: Uint8Array): boolean {
  return bytes.length >= 4 && bytes[0] === 0x1a && bytes[1] === 0x45 && bytes[2] === 0xdf && bytes[3] === 0xa3;
}

function ascii(bytes: Uint8Array, start: number, end: number): string {
  let out = "";
  for (let i = start; i < end; i++) out += String.fromCharCode(bytes[i] ?? 0);
  return out;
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
