import { PREGUNTAS } from "./data.ts";
import {
  calcularPuntajes,
  correoValido,
  nombreCompletoValido,
  resolverPerfil,
  telefonoValido,
  verificarClave,
} from "./logic.ts";

function assert(cond: boolean, msg: string) {
  if (!cond) throw new Error(msg);
}

assert(PREGUNTAS.length === 12, "12 preguntas");
assert(verificarClave().length === 0, "clave de puntuación intacta");

const todoA = Array.from({ length: 12 }, () => 0);
const pA = calcularPuntajes(todoA);
assert(pA.tecnico + pA.salvavidas + pA.arquitecto === 12, "suma 12");
assert(resolverPerfil({ arquitecto: 8, salvavidas: 2, tecnico: 2 }) === "arquitecto", "único");
assert(resolverPerfil({ arquitecto: 5, salvavidas: 5, tecnico: 2 }) === "generalista", "empate 2");
assert(resolverPerfil({ arquitecto: 4, salvavidas: 4, tecnico: 4 }) === "generalista", "empate 3");
assert(resolverPerfil({ arquitecto: 6, salvavidas: 6, tecnico: 0 }) === "generalista", "6-6-0");

assert(nombreCompletoValido("Dani Jiménez"), "nombre ok");
assert(!nombreCompletoValido("Dani"), "falta apellido");
assert(correoValido("dani@factos.com.co"), "correo ok");
assert(!correoValido("dani@factos"), "correo corto");
assert(telefonoValido("3001234567"), "tel ok");
assert(!telefonoValido("123"), "tel corto");

console.log("test-deformacion logic ok");
