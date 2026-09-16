import { scenarios, scenarioServices } from "@/content";
import { groupRecommendations } from "./scenario-reco.ts";

function assert(cond: boolean, msg: string) {
  if (!cond) throw new Error(msg);
}

// Todo escenario debe tener un servicio mapeado, o la card se quedaría vacía
// para una selección válida.
for (const s of scenarios) {
  assert(!!scenarioServices[s.id], `escenario sin servicio: ${s.id}`);
}

// Selección vacía → sin recomendaciones.
assert(groupRecommendations([], scenarios, scenarioServices).length === 0, "vacío no recomienda");

// Un escenario → un servicio con una razón.
const uno = groupRecommendations(["silencio"], scenarios, scenarioServices);
const primero = uno[0];
assert(uno.length === 1 && !!primero && primero.reasons.length === 1, "una selección, una razón");
assert(!!primero && primero.service === "Coaching", "silencio → Coaching");

// Escenarios que comparten servicio se agrupan (tiempo y guion → Flow Learning).
const combo = groupRecommendations(["tiempo", "guion", "pedido"], scenarios, scenarioServices);
const flow = combo.find((r) => r.service === "Flow Learning");
assert(!!flow && flow.reasons.length === 2, "tiempo+guion agrupan en Flow Learning");
assert(combo.length === 2, "3 escenarios → 2 servicios (uno agrupado)");

// Un id inexistente se ignora sin romper.
assert(
  groupRecommendations(["no-existe", "energia"], scenarios, scenarioServices).length === 1,
  "ids desconocidos se ignoran",
);

console.log("scenario-reco ok");
