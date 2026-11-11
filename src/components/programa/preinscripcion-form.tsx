import { useState, type FormEvent } from "react";
import { PAISES } from "@/lib/test-deformacion/paises";
import { OutlineIcon } from "@/components/site/outline-icon";

const PAGOS = ["Transferencia", "PayPal", "Global66"] as const;
const FIELD =
  "mt-2 w-full rounded-xl border-2 border-brand-violet/25 bg-white px-4 py-3 text-lg text-brand-ink outline-none focus:border-brand-violet";

export function PreinscripcionForm() {
  const [estado, setEstado] = useState<"idle" | "enviando" | "listo" | "error">("idle");
  const [mensaje, setMensaje] = useState("");

  async function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const codigoPais = String(form.get("codigo") ?? "");
    const pais = PAISES.find((p) => p[0] === codigoPais);
    setEstado("enviando");
    setMensaje("");
    try {
      const response = await fetch("/api/preinscripcion", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: form.get("nombre"),
          apellido: form.get("apellido"),
          codigo: pais?.[2] ?? "",
          celular: form.get("celular"),
          correo: form.get("correo"),
          pais: form.get("pais"),
          espera: form.get("espera"),
          pago: form.get("pago"),
          sitio: form.get("sitio"),
        }),
      });
      const data = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok || !data.ok) {
        setEstado("error");
        setMensaje(data.error || "No pudimos enviar la preinscripción. Inténtalo de nuevo en un momento.");
        return;
      }
      setEstado("listo");
      setMensaje("Listo. Recibimos tu preinscripción. Te escribimos pronto.");
      e.currentTarget.reset();
    } catch {
      setEstado("error");
      setMensaje("No pudimos enviar la preinscripción. Revisa tu conexión e inténtalo de nuevo.");
    }
  }

  return (
    <form onSubmit={enviar} noValidate className="relative rounded-2xl bg-brand-paper p-6 text-brand-ink md:p-8">
      <div className="flex items-center gap-4">
        <div className="size-10 text-brand-violet">
          <OutlineIcon name="cubo" />
        </div>
        <h2 className="font-titulo text-3xl md:text-4xl">Preinscribirme</h2>
      </div>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed">
        Cupo limitado. Déjanos tus datos y te contamos cómo empezar el 1 de diciembre.
      </p>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        <label className="block text-sm font-bold tracking-[0.12em] uppercase">
          Nombre
          <input name="nombre" required autoComplete="given-name" className={FIELD} />
        </label>
        <label className="block text-sm font-bold tracking-[0.12em] uppercase">
          Apellido
          <input name="apellido" required autoComplete="family-name" className={FIELD} />
        </label>
        <label className="block text-sm font-bold tracking-[0.12em] uppercase">
          Celular
          <span className="mt-2 flex gap-2">
            <select
              name="codigo"
              required
              defaultValue="CO"
              aria-label="Código del país"
              className="w-[42%] rounded-xl border-2 border-brand-violet/25 bg-white px-3 py-3 text-base text-brand-ink outline-none focus:border-brand-violet"
            >
              {PAISES.map(([code, name, dial]) => (
                <option key={code} value={code}>
                  {name} {dial}
                </option>
              ))}
            </select>
            <input
              name="celular"
              required
              inputMode="tel"
              autoComplete="tel-national"
              aria-label="Número de celular"
              className="w-full rounded-xl border-2 border-brand-violet/25 bg-white px-4 py-3 text-lg text-brand-ink outline-none focus:border-brand-violet"
            />
          </span>
        </label>
        <label className="block text-sm font-bold tracking-[0.12em] uppercase">
          Correo
          <input name="correo" type="email" required autoComplete="email" className={FIELD} />
        </label>
        <label className="block text-sm font-bold tracking-[0.12em] uppercase md:col-span-2">
          País
          <select name="pais" required defaultValue="Colombia" className={FIELD}>
            {PAISES.map(([code, name]) => (
              <option key={code} value={name}>
                {name}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm font-bold tracking-[0.12em] uppercase md:col-span-2">
          ¿Qué esperas del programa?
          <textarea name="espera" required rows={4} className={FIELD} />
        </label>
      </div>

      <fieldset className="mt-6">
        <legend className="text-sm font-bold tracking-[0.12em] uppercase">
          Método de pago de tu preferencia
        </legend>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {PAGOS.map((pago) => (
            <label
              key={pago}
              className="flex cursor-pointer items-center gap-3 rounded-2xl border-2 border-brand-violet/25 bg-white px-4 py-3 text-lg has-[:checked]:border-brand-green has-[:checked]:bg-brand-mint"
            >
              <input type="radio" name="pago" value={pago} required className="size-4 accent-brand-green" />
              {pago}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden>
        Sitio web
        <input name="sitio" tabIndex={-1} autoComplete="off" />
      </label>

      <button
        type="submit"
        disabled={estado === "enviando"}
        className="mt-8 inline-flex items-center gap-3 rounded-xl bg-brand-mint px-8 py-4 text-sm font-bold tracking-[0.12em] text-brand-ink uppercase disabled:opacity-60 md:px-10 md:py-5 md:text-base"
      >
        {estado === "enviando" ? "Enviando" : "Preinscribirme"}
      </button>
      {mensaje ? (
        <p role="status" className={`mt-4 text-lg ${estado === "error" ? "text-brand-violet" : "text-brand-green"}`}>
          {mensaje}
        </p>
      ) : null}
    </form>
  );
}
