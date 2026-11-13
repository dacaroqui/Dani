import { createFileRoute, redirect } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/layout";
import { TestExperience } from "@/components/test-deformacion/test-experience";

export const Route = createFileRoute("/test-deformado")({
  beforeLoad: () => {
    throw redirect({ to: "/interacciones" });
  },
});

/** La experiencia del test sigue en el repo para volver a enlazarla. */

function TestDeformadoPage() {
  return (
    <SiteLayout closingBand={false} mesh="edge">
      <main className="relative z-20 min-h-[calc(100svh-3.5rem)] md:min-h-[calc(100svh-5rem)]">
        <div className="h-14 md:h-20" />
        <TestExperience />
      </main>
    </SiteLayout>
  );
}
