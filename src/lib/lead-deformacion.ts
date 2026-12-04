import { PERFILES, type PerfilClave } from "@/lib/test-deformacion/data";
import { correoValido, nombreCompletoValido, telefonoValido, type Puntajes } from "@/lib/test-deformacion/logic";
import { PAISES } from "@/lib/test-deformacion/paises";

export const PERFILES_VALIDOS = ["arquitecto", "salvavidas", "tecnico", "generalista"] as const;

export type RespuestaLead = {
  numero: number;
  letra: string;
  texto: string;
  perfil: string;
};

export type LeadDeformacion = {
  nombre: string;
  correo: string;
  pais: string;
  telefono: string;
  perfil: PerfilClave;
  puntajes: Puntajes;
  respuestas: RespuestaLead[];
};

export function indicativoPais(pais: string): string {
  const fila = PAISES.find((item) => item[0] === pais);
  return fila?.[2] ?? "";
}

export function nombrePais(pais: string): string {
  const fila = PAISES.find((item) => item[0] === pais);
  return fila?.[1] ?? pais;
}

export function nombrePerfil(perfil: PerfilClave): string {
  return PERFILES[perfil].nombre;
}

export function validarLead(
  raw: unknown,
): { ok: true; data: LeadDeformacion } | { ok: false; error: string } {
  if (!raw || typeof raw !== "object") return { ok: false, error: "Faltan datos del formulario." };
  const body = raw as Record<string, unknown>;
  const nombre = texto(body["nombre"], 120);
  const correo = texto(body["correo"], 120);
  const pais = texto(body["pais"], 8).toUpperCase();
  const telefono = texto(body["telefono"], 20);
  const perfil = texto(body["perfil"], 20);

  if (!nombre) return { ok: false, error: "Escribe tu nombre y apellido." };
  if (!nombreCompletoValido(nombre)) {
    return { ok: false, error: "Falta el apellido: escribe tu nombre completo." };
  }
  if (!correoValido(correo)) return { ok: false, error: "Revisa tu correo: parece incompleto." };
  if (!indicativoPais(pais)) return { ok: false, error: "Elige el país de tu número." };
  if (!telefonoValido(telefono)) {
    return { ok: false, error: "Revisa tu número de teléfono, sin el indicativo del país." };
  }
  if (!PERFILES_VALIDOS.includes(perfil as PerfilClave)) {
    return { ok: false, error: "Falta el resultado del test." };
  }
  const puntajes = validarPuntajes(body["puntajes"]);
  if (!puntajes) return { ok: false, error: "Faltan los puntajes del test." };
  const respuestas = validarRespuestas(body["respuestas"]);
  if (!respuestas) return { ok: false, error: "Faltan las respuestas del test." };

  return {
    ok: true,
    data: {
      nombre,
      correo,
      pais,
      telefono,
      perfil: perfil as PerfilClave,
      puntajes,
      respuestas,
    },
  };
}

export function filaHoja(data: LeadDeformacion, fecha = new Date()) {
  return {
    tipo: "test-deformacion",
    timestamp: fecha.toISOString(),
    nombre: data.nombre,
    correo: data.correo,
    pais: nombrePais(data.pais),
    codigo: indicativoPais(data.pais),
    celular: data.telefono.replace(/\D/g, ""),
    perfil: nombrePerfil(data.perfil),
    perfilClave: data.perfil,
    arquitecto: data.puntajes.arquitecto,
    salvavidas: data.puntajes.salvavidas,
    tecnico: data.puntajes.tecnico,
    respuestas: data.respuestas
      .map((item) => `${item.numero}${item.letra} (${item.perfil})`)
      .join(", "),
  };
}

function texto(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.trim().replace(/\s+/g, " ").slice(0, max);
}

function validarPuntajes(raw: unknown): Puntajes | null {
  if (!raw || typeof raw !== "object") return null;
  const body = raw as Record<string, unknown>;
  const arquitecto = entero(body["arquitecto"]);
  const salvavidas = entero(body["salvavidas"]);
  const tecnico = entero(body["tecnico"]);
  if (arquitecto === null || salvavidas === null || tecnico === null) return null;
  if (arquitecto + salvavidas + tecnico !== 12) return null;
  return { arquitecto, salvavidas, tecnico };
}

function entero(value: unknown): number | null {
  if (typeof value !== "number" || !Number.isInteger(value) || value < 0 || value > 12) return null;
  return value;
}

function validarRespuestas(raw: unknown): RespuestaLead[] | null {
  if (!Array.isArray(raw) || raw.length !== 12) return null;
  const respuestas: RespuestaLead[] = [];
  for (let i = 0; i < raw.length; i++) {
    const item = raw[i];
    if (!item || typeof item !== "object") return null;
    const row = item as Record<string, unknown>;
    const numero = entero(row["numero"]);
    const letra = texto(row["letra"], 1).toUpperCase();
    const textoResp = texto(row["texto"], 400);
    const perfil = texto(row["perfil"], 20);
    if (numero !== i + 1 || !/^[ABC]$/.test(letra) || !textoResp) return null;
    respuestas.push({ numero, letra, texto: textoResp, perfil });
  }
  return respuestas;
}
