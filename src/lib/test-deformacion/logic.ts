import { PREGUNTAS, type PerfilBase, type PerfilClave } from "./data";

export type Puntajes = Record<PerfilBase, number>;

export function calcularPuntajes(respuestas: (number | null)[]): Puntajes {
  const puntajes: Puntajes = { arquitecto: 0, salvavidas: 0, tecnico: 0 };
  for (let i = 0; i < PREGUNTAS.length; i++) {
    const elegida = respuestas[i];
    if (elegida === null || elegida === undefined) continue;
    const pregunta = PREGUNTAS[i];
    const opcion = pregunta?.opciones[elegida];
    if (!opcion) continue;
    puntajes[opcion.perfil] += 1;
  }
  return puntajes;
}

export function resolverPerfil(puntajes: Puntajes): PerfilClave {
  const claves: PerfilBase[] = ["arquitecto", "salvavidas", "tecnico"];
  const maximo = Math.max(puntajes.arquitecto, puntajes.salvavidas, puntajes.tecnico);
  const lideres = claves.filter((c) => puntajes[c] === maximo);
  return lideres.length === 1 ? (lideres[0] as PerfilClave) : "generalista";
}

export function correoValido(valor: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(valor);
}

export function nombreCompletoValido(valor: string) {
  return valor.split(/\s+/).filter(Boolean).length >= 2;
}

export function telefonoValido(valor: string) {
  const digitos = valor.replace(/\D/g, "");
  return digitos.length >= 6 && digitos.length <= 15;
}

export function formatearMarcado(texto: string) {
  const seguro = texto
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
  return seguro
    .replace(/\*\*\s*([\s\S]+?)\s*\*\*/g, "<strong>$1</strong>")
    .replace(/\*\s*([^*]+?)\s*\*/g, "<em>$1</em>");
}

export function verificarClave() {
  const problemas: string[] = [];
  PREGUNTAS.forEach((p) => {
    if (p.opciones.length !== 3) {
      problemas.push(`La pregunta ${p.numero} no tiene 3 opciones.`);
    }
    const perfiles = p.opciones.map((o) => o.perfil);
    if (new Set(perfiles).size !== 3) {
      problemas.push(`La pregunta ${p.numero} repite perfiles: ${perfiles.join(", ")}`);
    }
  });
  return problemas;
}

export const CLAVE_RESULTADO = "deformado.resultado.v1";
export const CLAVE_LEAD = "deformado.lead.v1";

export type ResultadoGuardado = {
  perfil: PerfilClave;
  puntajes: Puntajes;
  fecha: number;
};

export type LeadGuardado = {
  nombre: string;
  correo: string;
  pais: string;
  telefono: string;
};

export function leerJson<T>(clave: string): T | null {
  try {
    const crudo = localStorage.getItem(clave);
    if (!crudo) return null;
    return JSON.parse(crudo) as T;
  } catch {
    return null;
  }
}

export function guardarJson(clave: string, valor: unknown) {
  try {
    localStorage.setItem(clave, JSON.stringify(valor));
  } catch {
    /* modo privado o cupo lleno */
  }
}

export function borrarClavesTest() {
  try {
    localStorage.removeItem(CLAVE_RESULTADO);
    localStorage.removeItem(CLAVE_LEAD);
  } catch {
    /* nada */
  }
}
