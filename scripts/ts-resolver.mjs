// Hook de resolución para correr los *.check.ts con Node puro (sin dependencias).
// Resuelve el alias "@/..." hacia src/ y los imports sin extensión (.ts, .tsx, /index.ts).
import { existsSync, statSync } from "node:fs";
import { dirname, resolve as resolvePath } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const raiz = resolvePath(dirname(fileURLToPath(import.meta.url)), "..");
const EXTENSIONES = ["", ".ts", ".tsx", "/index.ts", "/index.tsx"];

function probar(base) {
  for (const ext of EXTENSIONES) {
    const candidato = base + ext;
    if (existsSync(candidato) && statSync(candidato).isFile()) return candidato;
  }
  return null;
}

export async function resolve(specifier, context, nextResolve) {
  let base = null;
  if (specifier.startsWith("@/")) {
    base = resolvePath(raiz, "src", specifier.slice(2));
  } else if (
    (specifier.startsWith("./") || specifier.startsWith("../")) &&
    context.parentURL?.startsWith("file:")
  ) {
    base = resolvePath(dirname(fileURLToPath(context.parentURL)), specifier);
  }
  if (base) {
    const archivo = probar(base);
    if (archivo) return { url: pathToFileURL(archivo).href, shortCircuit: true };
  }
  return nextResolve(specifier, context);
}
