import type { Scenario, ScenarioService } from "@/content";

export type Recommendation = {
  service: string;
  href: ScenarioService["href"];
  reasons: { short: string; fit: string }[];
};

// Agrupa los escenarios que el usuario seleccionó por el servicio de Dani que
// aplica, para que la card muestre un servicio una sola vez aunque varios
// escenarios lo motiven. Preserva el orden de aparición en `scenarios`.
export function groupRecommendations(
  selectedIds: readonly string[],
  scenarios: readonly Scenario[],
  services: Record<string, ScenarioService>,
): Recommendation[] {
  const selected = new Set(selectedIds);
  const byService = new Map<string, Recommendation>();

  for (const scenario of scenarios) {
    if (!selected.has(scenario.id)) continue;
    const svc = services[scenario.id];
    if (!svc) continue;

    const existing = byService.get(svc.service);
    if (existing) {
      existing.reasons.push({ short: scenario.short, fit: svc.fit });
    } else {
      byService.set(svc.service, {
        service: svc.service,
        href: svc.href,
        reasons: [{ short: scenario.short, fit: svc.fit }],
      });
    }
  }

  return [...byService.values()];
}
