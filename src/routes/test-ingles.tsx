import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/test-ingles")({
  beforeLoad: () => {
    throw redirect({ to: "/ingles/test" });
  },
});
