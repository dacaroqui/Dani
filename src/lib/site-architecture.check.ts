// Arquitectura del sitio: rutas críticas, endpoints y candados de despliegue.
// Lee archivos como texto (no importa componentes) para correr con Node puro.
import { existsSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { AUDIO_BITS_POR_SEGUNDO, MAX_AUDIO_ENVIO } from "./test-ingles/audio.ts";
import { REMITENTE_POR_DEFECTO } from "./lead-deformacion-email.ts";

function assert(cond: boolean, msg: string) {
  if (!cond) throw new Error(msg);
}

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..");
const existe = (ruta: string) => existsSync(join(raiz, ruta));
const leer = (ruta: string) => readFileSync(join(raiz, ruta), "utf8");

// 1. Rutas críticas: archivo, ruta registrada en routeTree.gen.ts y createFileRoute.
const rutas: Array<[string, string]> = [
  ["src/routes/index.tsx", "/"],
  ["src/routes/como-entrar.tsx", "/como-entrar"],
  ["src/routes/contacto.tsx", "/contacto"],
  ["src/routes/deformacion.tsx", "/deformacion"],
  ["src/routes/ingles.tsx", "/ingles"],
  ["src/routes/ingles_.test.tsx", "/ingles/test"],
  ["src/routes/interacciones.tsx", "/interacciones"],
  ["src/routes/interacciones_.programa.tsx", "/interacciones/programa"],
  ["src/routes/sobre-dani.tsx", "/sobre-dani"],
  ["src/routes/test-deformado.tsx", "/test-deformado"],
  ["src/routes/test-ingles.tsx", "/test-ingles"],
  ["src/routes/api/lead.ts", "/api/lead"],
  ["src/routes/api/test-ingles.ts", "/api/test-ingles"],
];
const arbol = leer("src/routeTree.gen.ts");
for (const [archivo, ruta] of rutas) {
  assert(existe(archivo), `Falta la ruta ${ruta}: ${archivo}`);
  assert(arbol.includes(`'${ruta}': typeof`), `routeTree.gen.ts no registra ${ruta}`);
  assert(leer(archivo).includes("createFileRoute("), `${archivo} no exporta una ruta`);
}
for (const archivo of [
  "src/server.ts",
  "src/start.ts",
  "src/router.tsx",
  "src/routes/__root.tsx",
  "src/content.ts",
  "vite.config.ts",
  "AGENTS.md",
]) {
  assert(existe(archivo), `Falta el archivo base ${archivo}`);
}

// 2. Candados de package.json: el build no corre si fallan tipos o pruebas.
const pkg = JSON.parse(leer("package.json")) as { scripts: Record<string, string> };
const { scripts } = pkg;
assert(scripts["test"]?.includes("run-checks.mjs") === true, "package.json: test debe correr scripts/run-checks.mjs");
assert(
  scripts["verify"]?.includes("tsc --noEmit") === true && scripts["verify"].includes("run-checks.mjs"),
  "package.json: verify debe correr typecheck (tsc --noEmit) y las pruebas",
);
const build = scripts["build"] ?? "";
const iTipos = build.indexOf("tsc --noEmit");
const iPruebas = build.indexOf("run-checks.mjs");
const iVite = build.indexOf("vite build");
assert(
  iTipos !== -1 && iPruebas > iTipos && iVite > iPruebas,
  "package.json: build debe correr tsc --noEmit, luego las pruebas y al final vite build",
);
assert(!/\|\||;/.test(build), "package.json: build no puede ignorar fallos (sin || ni ;)");

// 3. CI de GitHub Actions. El token del bot no tiene el permiso `workflow`, así que
// mientras David no lo active el archivo vive en scripts/ci.yml.pendiente y se mueve
// a .github/workflows/ci.yml (git mv). Cuando el real exista, es el único que vale.
const rutaCi = existe(".github/workflows/ci.yml") ? ".github/workflows/ci.yml" : "scripts/ci.yml.pendiente";
assert(existe(rutaCi), "Falta el CI: .github/workflows/ci.yml");
const ci = leer(rutaCi);
for (const frag of ["pull_request", "push", "main", "bun install", "typecheck", "bun run test", "bun run build"]) {
  assert(ci.includes(frag), `${rutaCi} no incluye «${frag}»`);
}
if (rutaCi.endsWith(".pendiente")) {
  console.warn("AVISO: el CI aún no está activo; mover scripts/ci.yml.pendiente a .github/workflows/ci.yml");
}

// 4. AGENTS.md conserva el bloque de Lovable y las reglas del bot de Dani.
const agents = leer("AGENTS.md");
assert(
  agents.includes("<!-- LOVABLE:BEGIN -->") && agents.includes("<!-- LOVABLE:END -->"),
  "AGENTS.md perdió el bloque de Lovable",
);
assert(agents.includes("src/content.ts"), "AGENTS.md debe nombrar src/content.ts como archivo editable");

// 5. /api/test-ingles
const ingles = leer("src/routes/api/test-ingles.ts");
assert(MAX_AUDIO_ENVIO === 4 * 1024 * 1024, "audio.ts: el límite de envío debe ser 4 MB");
assert(AUDIO_BITS_POR_SEGUNDO === 32_000, "audio.ts: la grabación debe ser Opus a 32 kbps");
assert(/const MAX_AUDIO = 4 \* 1024 \* 1024;/.test(ingles), "test-ingles.ts: el tope del servidor debe ser 4 MB");
assert(/temperature:\s*1,/.test(ingles), "test-ingles.ts: Moonshot exige temperature: 1");
assert(!/temperature:\s*0\./.test(ingles), "test-ingles.ts: Moonshot rechaza temperature distinto de 1");
assert(
  ingles.includes('env("RESEND_FROM") ?? "Dani Jiménez <hola@danijimenez.co>"'),
  "test-ingles.ts: el remitente por defecto debe ser hola@danijimenez.co",
);
assert(ingles.includes("content_type: adjunto.contentType"), "test-ingles.ts: el adjunto debe llevar content_type");
assert(ingles.includes("clasificarAdjuntoAudio("), "test-ingles.ts: el adjunto se clasifica como audio");
// La respuesta al navegador nunca trae puntajes ni correcciones.
assert(
  ingles.includes("return json({ ok: true, correo });"),
  "test-ingles.ts: la respuesta al navegador solo puede ser { ok, correo }",
);
const respuestasOk = ingles.match(/json\(\{\s*ok:\s*true[^}]*\}/g) ?? [];
for (const r of respuestasOk) {
  assert(
    !/resultado|total|nivel|sustento|incorrectas|gramatica|lectura|voz/i.test(r),
    `test-ingles.ts: una respuesta filtra la evaluación al usuario: ${r}`,
  );
}
const experiencia = leer("src/components/test-ingles/experiencia.tsx");
assert(
  !/resultado\.(total|nivel|sustento|incorrectas|gramatica|lectura|voz)|data\.resultado/.test(experiencia),
  "experiencia.tsx: la pantalla del test no puede mostrar puntajes ni feedback",
);
assert(experiencia.includes("Recibimos tu test."), "experiencia.tsx: perdió la pantalla de cierre");

// 6. /api/lead
const lead = leer("src/routes/api/lead.ts");
assert(lead.includes('createFileRoute("/api/lead")') && lead.includes("POST"), "lead.ts: debe exponer POST /api/lead");
assert(REMITENTE_POR_DEFECTO.includes("hola@danijimenez.co"), "lead: el remitente por defecto debe ser hola@danijimenez.co");

// 7. Ningún endpoint envía desde otro dominio que no sea el de Dani.
const dominioProhibido = ["villamartha", "com", "co"].join(".");
for (const archivo of ["src/routes/api/lead.ts", "src/routes/api/test-ingles.ts", "src/routes/api/preinscripcion.ts"]) {
  const texto = leer(archivo);
  assert(!texto.toLowerCase().includes(dominioProhibido), `${archivo} menciona ${dominioProhibido}`);
  for (const m of texto.matchAll(/\?\?\s*"[^"]*<([^>]+)>"/g)) {
    assert(m[1]!.endsWith("@danijimenez.co"), `${archivo}: remitente fuera de danijimenez.co (${m[1]})`);
  }
}

console.log("site-architecture ok");
