import { createFileRoute, Navigate } from "@tanstack/react-router";

const title = "¿Qué tan deformado estás? | Dani Jiménez";

export const Route = createFileRoute("/test")({
  head: () => ({
    meta: [{ title }, { name: "description", content: "Test de autoobservación sobre cómo lideras tus interacciones." }],
  }),
  component: () => <Navigate to="/test-deformado" replace />,
});
