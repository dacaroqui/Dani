// Integridad del contenido editable (src/content.ts y textos públicos).
// Esta prueba protege a Dani y a su bot: pueden cambiar textos libremente,
// pero no pueden dejar secciones vacías, cambiar el LinkedIn o el correo por
// error, ni reintroducir palabras descartadas.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import * as content from "@/content";

function assert(cond: boolean, msg: string) {
  if (!cond) throw new Error(msg);
}

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..");
const leer = (ruta: string) => readFileSync(join(raiz, ruta), "utf8");

function vacio(v: unknown) {
  return typeof v !== "string" || v.trim().length === 0;
}

function textos(valor: unknown, ruta: string, salida: Array<[string, string]> = []) {
  if (typeof valor === "string") salida.push([ruta, valor]);
  else if (Array.isArray(valor)) valor.forEach((v, i) => textos(v, `${ruta}[${i}]`, salida));
  else if (valor && typeof valor === "object") {
    for (const [k, v] of Object.entries(valor)) textos(v, `${ruta}.${k}`, salida);
  }
  return salida;
}

// 1. Secciones obligatorias presentes y no vacías.
const secciones = {
  navLinks: content.navLinks,
  englishProducts: content.englishProducts,
  interaccionProducts: content.interaccionProducts,
  tools: content.tools,
  scenarios: content.scenarios,
  scenarioServices: Object.values(content.scenarioServices),
  pathSteps: content.pathSteps,
  audiences: content.audiences,
  caminos: content.caminos,
  orgs: content.orgs,
  testimonios: content.testimonios,
  testQuestions: content.testQuestions,
  englishTestQuestions: content.englishTestQuestions,
} as const;
for (const [nombre, lista] of Object.entries(secciones)) {
  assert(Array.isArray(lista) && lista.length > 0, `content.ts: la sección ${nombre} quedó vacía`);
}
assert(!vacio(content.site.name) && !vacio(content.site.tagline), "content.ts: site sin nombre o tagline");
assert(content.site.axis.length === 3, "content.ts: site.axis debe tener 3 ejes");

// 2. Campos obligatorios por tipo de ítem (ningún texto visible en blanco).
const obligatorios: Array<[string, readonly unknown[], string[]]> = [
  ["englishProducts", content.englishProducts, ["id", "title", "lede", "body"]],
  ["interaccionProducts", content.interaccionProducts, ["id", "title", "lede", "body"]],
  ["tools", content.tools, ["id", "name", "what", "forWhat", "when"]],
  ["scenarios", content.scenarios, ["id", "short", "label", "text"]],
  ["testimonios", content.testimonios, ["pregunta", "q", "name", "a"]],
  ["caminos", content.caminos, ["id", "nombre", "claim", "sub", "lineLabel"]],
];
for (const [nombre, lista, campos] of obligatorios) {
  lista.forEach((item, i) => {
    for (const campo of campos) {
      const v = (item as Record<string, unknown>)[campo];
      assert(!vacio(v), `content.ts: ${nombre}[${i}].${campo} está vacío`);
    }
  });
}
for (const camino of content.caminos) {
  assert(camino.productos.length > 0, `content.ts: camino ${camino.id} sin productos`);
  for (const p of camino.productos) {
    assert(!vacio(p.nombre) && !vacio(p.lede) && !vacio(p.slug), `content.ts: producto incompleto en ${camino.id}`);
  }
}

// 3. Ids únicos (un id repetido rompe tarjetas y enlaces).
for (const [nombre, lista] of [
  ["englishProducts", content.englishProducts],
  ["interaccionProducts", content.interaccionProducts],
  ["tools", content.tools],
  ["scenarios", content.scenarios],
] as const) {
  const ids = lista.map((x) => x.id);
  assert(new Set(ids).size === ids.length, `content.ts: ids repetidos en ${nombre}`);
}

// 4. Correo y LinkedIn de Dani.
assert(content.CONTACT_EMAIL === "djimenez@factos.com.co", "content.ts: CONTACT_EMAIL cambió");
assert(content.CONTACT_MAILTO === "mailto:djimenez@factos.com.co", "content.ts: CONTACT_MAILTO cambió");
assert(
  content.CONTACT_LINKEDIN === "https://www.linkedin.com/in/dani-jim%C3%A9nez-97b53223/",
  "content.ts: el LinkedIn de Dani cambió",
);
const footer = leer("src/components/site/footer.tsx");
assert(footer.includes("CONTACT_LINKEDIN"), "footer.tsx debe usar CONTACT_LINKEDIN");

// 5. Ningún texto de content.ts con em dash (regla de copy) ni correos de villamartha.
// Armado por partes para que esta prueba no se detecte a sí misma.
const dominioProhibido = ["villamartha", "com", "co"].join(".");
for (const [ruta, texto] of textos(content, "content")) {
  assert(!texto.includes("\u2014"), `content.ts: ${ruta} tiene em dash (usa coma, punto o dos puntos)`);
  assert(!texto.toLowerCase().includes(dominioProhibido), `content.ts: ${ruta} usa ${dominioProhibido}`);
}

// 6. Ningún archivo de src/ (salvo las pruebas) menciona el dominio de villamartha.
function archivos(dir: string, salida: string[] = []) {
  for (const nombre of readdirSync(dir)) {
    const ruta = join(dir, nombre);
    if (statSync(ruta).isDirectory()) archivos(ruta, salida);
    else if (/\.(ts|tsx|css)$/.test(nombre) && !nombre.endsWith(".check.ts")) salida.push(ruta);
  }
  return salida;
}
for (const ruta of archivos(join(raiz, "src"))) {
  const texto = readFileSync(ruta, "utf8").toLowerCase();
  assert(!texto.includes(dominioProhibido), `${relative(raiz, ruta)} menciona ${dominioProhibido}`);
}

// 7. Palabras descartadas donde ya se quitaron (solo esos lugares, para no dar
// falsos positivos con el temario del programa).
const descartadas = /facilitaci[oó]n con criterio|facilitador|coaches/i;
for (const ruta of [
  "src/components/site/footer.tsx",
  "src/routes/como-entrar.tsx",
  "src/routes/test.tsx",
  "src/routes/test-deformado.tsx",
  "src/lib/test-deformacion/data.ts",
]) {
  assert(!descartadas.test(leer(ruta)), `${ruta} volvió a usar una palabra descartada`);
}
for (const a of content.audiences) {
  for (const [ruta, texto] of textos(a, "audiences")) {
    assert(!descartadas.test(texto), `content.ts: ${ruta} usa una palabra descartada`);
  }
}
assert(footer.includes("Interacciones con criterio"), "footer.tsx perdió «Interacciones con criterio»");

// 8. Sin numeraciones decorativas quitadas.
const programa = leer("src/routes/interacciones_.programa.tsx");
assert(!/["'>]0[1-4]["'<]/.test(programa), "El programa volvió a numerar 01 a 04");
const test = leer("src/components/test-deformacion/test-experience.tsx");
assert(!/01\s*\/\s*12/.test(test), "El test volvió a usar «01 / 12»");

console.log("content-integrity ok");
