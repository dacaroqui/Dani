import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout, PageIntro } from "@/components/site/layout";
import { englishTestQuestions, englishTestResult } from "@/content";

const title = "Test diagnóstico de inglés — Dani Jiménez";

export const Route = createFileRoute("/test-ingles")({
  head: () => ({
    meta: [
      { title },
      {
        name: "description",
        content:
          "Diagnóstico de la línea de inglés: desde dónde hablas cuando el trabajo aprieta. Sin correo.",
      },
    ],
  }),
  component: TestInglesPage,
});

function TestInglesPage() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const done = step >= englishTestQuestions.length;
  const q = englishTestQuestions[step];
  const score = answers.reduce((a, b) => a + b, 0);
  const result = englishTestResult(score);

  return (
    <SiteLayout>
      <main>
        <PageIntro
          eyebrow="English · sin correo"
          eyebrowClass="text-brand-green"
          title="¿Desde dónde hablas inglés?"
          lede="Cinco situaciones. No es un examen de gramática: es una lectura de lo que haces cuando el trabajo aprieta."
        />
        <div className="relative z-20 mx-auto max-w-[720px] px-5 pb-28 md:px-10">
          {!done && q ? (
            <div>
              <p className="eyebrow">
                {String(step + 1).padStart(2, "0")} /{" "}
                {String(englishTestQuestions.length).padStart(2, "0")}
              </p>
              <h2 className="font-display mt-4 text-3xl md:text-4xl">{q.prompt}</h2>
              <div className="mt-8 flex flex-col gap-3">
                {q.options.map((o) => (
                  <button
                    key={o.id}
                    type="button"
                    onClick={() => {
                      setAnswers((prev) => [...prev, o.score]);
                      setStep((s) => s + 1);
                    }}
                    className="card-marca grain rounded-xl px-5 py-4 text-left hover:text-primary"
                  >
                    {o.label}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div>
              <p className="eyebrow">Lectura</p>
              <h2 className="font-display mt-4 text-4xl md:text-5xl">{result.title}</h2>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{result.body}</p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  to="/contacto"
                  className="border border-primary px-6 py-4 text-sm tracking-[0.16em] text-primary uppercase"
                >
                  Conversar
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setStep(0);
                    setAnswers([]);
                  }}
                  className="border border-border px-6 py-4 text-sm tracking-[0.16em] uppercase hover:border-primary"
                >
                  Repetir
                </button>
              </div>
              <p className="mt-10 text-sm text-muted-foreground">
                Si quieres que Dani reciba esta lectura, escríbele. No hace falta dejar el correo
                aquí.
              </p>
            </div>
          )}
        </div>
      </main>
    </SiteLayout>
  );
}
