// Corre TODOS los src/**/*.check.ts, uno por proceso, con Node (>= 22.6).
// Funciona igual con `bun run test`, `npm run test`, Vercel y GitHub Actions.
// Si no encuentra ninguna prueba o alguna falla, sale con código 1.
import { spawnSync } from "node:child_process";
import { readdirSync, statSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const MINIMO_ESPERADO = 11; // si alguien borra pruebas, el candado lo detecta

function buscar(dir, salida = []) {
  for (const nombre of readdirSync(dir)) {
    const ruta = join(dir, nombre);
    if (statSync(ruta).isDirectory()) buscar(ruta, salida);
    else if (nombre.endsWith(".check.ts")) salida.push(ruta);
  }
  return salida;
}

const archivos = buscar(join(raiz, "src")).sort();
if (archivos.length < MINIMO_ESPERADO) {
  console.error(
    `Se esperaban al menos ${MINIMO_ESPERADO} pruebas *.check.ts y hay ${archivos.length}. No se pueden borrar pruebas.`,
  );
  process.exit(1);
}

const fallidas = [];
for (const archivo of archivos) {
  const nombre = relative(raiz, archivo);
  const r = spawnSync(
    process.execPath,
    [
      "--experimental-strip-types",
      "--disable-warning=ExperimentalWarning",
      "--import",
      join(raiz, "scripts", "register-ts.mjs"),
      archivo,
    ],
    { cwd: raiz, encoding: "utf8" },
  );
  if (r.status === 0) {
    console.log(`PASS ${nombre}`);
  } else {
    console.log(`FAIL ${nombre}`);
    console.log(`${r.stdout ?? ""}${r.stderr ?? ""}`);
    fallidas.push(nombre);
  }
}

console.log(`\n${archivos.length - fallidas.length}/${archivos.length} pruebas pasaron`);
if (fallidas.length) {
  console.error(`Fallaron: ${fallidas.join(", ")}`);
  process.exit(1);
}
