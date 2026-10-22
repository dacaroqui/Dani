import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout, PageIntro } from "@/components/site/layout";
import { testQuestions, testResult } from "@/content";

const title = "¿Qué tan deformado estás? — Dani Jiménez";

export const Route = createFileRoute("/test")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: "Test de autoobservación. Sin correo para empezar." },
    ],
  }),
  component: TestPage,
});

function TestPage() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const done = step >= testQuestions.length;
  const q = testQuestions[step];
  const score = answers.reduce((a, b) => a + b, 0);
  const result = testResult(score);

  return (
    <SiteLayout>
      <main>
        <PageIntro
          eyebrow="Test · sin correo"
          title="¿Qué tan deformado estás?"
          lede="Cinco preguntas. Resultado al terminar. El correo no es la puerta de entrada."
        />
        <div className="mx-auto max-w-[720px] px-5 pb-28 md:px-10">
          {!done && q ? (
            <div>
              <p className="eyebrow">
                {String(step + 1).padStart(2, "0")} /{" "}
                {String(testQuestions.length).padStart(2, "0")}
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
                    className="card-marca grain rounded-xl px-5 py-4 text-left transition-transform duration-300 hover:-translate-y-0.5 hover:border-primary hover:text-primary"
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
