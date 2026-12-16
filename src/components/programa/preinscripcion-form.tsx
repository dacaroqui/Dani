import { useState, type FormEvent } from "react";
import { PAISES } from "@/lib/test-deformacion/paises";
import { OutlineIcon } from "@/components/site/outline-icon";
import { cn } from "@/lib/utils";

const PAGOS = ["Transferencia", "PayPal", "Global66", "Otro"] as const;

const FIELD =
  "mt-2 w-full rounded-2xl border-2 border-brand-violet/15 bg-white px-5 py-4 text-lg text-brand-ink outline-none placeholder:text-brand-ink/35 focus:border-brand-violet";

const LABEL = "block text-base font-semibold text-brand-ink";

export function PreinscripcionForm() {
  const [estado, setEstado] = useState<"idle" | "enviando" | "listo" | "error">("idle");
  const [mensaje, setMensaje] = useState("");
  const [pago, setPago] = useState("");

  async function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const codigoPais = String(form.get("codigo") ?? "");
    const paisCodigo = PAISES.find((p) => p[0] === codigoPais);
    const cedula = String(form.get("cedula") ?? "").trim();
    if (!/^[A-Za-z0-9]{5,15}$/.test(cedula)) {
      setEstado("error");
      setMensaje("Escribe tu documento: entre 5 y 15 letras o números.");
      return;
    }
    if (pago === "Otro" && !String(form.get("cual") ?? "").trim()) {
      setEstado("error");
      setMensaje("Cuéntanos cuál método de pago prefieres.");
      return;
    }
    setEstado("enviando");
    setMensaje("");
    try {
      const response = await fetch("/api/preinscripcion", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: form.get("nombre"),
          apellido: form.get("apellido"),
          cedula,
          codigo: paisCodigo?.[2] ?? "",
          celular: form.get("celular"),
          correo: form.get("correo"),
          espera: form.get("espera"),
          pago,
          cual: pago === "Otro" ? form.get("cual") : "",
          sitio: form.get("sitio"),
        }),
      });
      const data = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok || !data.ok) {
        setEstado("error");
        setMensaje(
          data.error || "No pudimos enviar la preinscripción. Inténtalo de nuevo en un momento.",
        );
        return;
      }
      setEstado("listo");
      setMensaje("");
    } catch {
      setEstado("error");
      setMensaje("No pudimos enviar la preinscripción. Revisa tu conexión e inténtalo de nuevo.");
    }
  }

  if (estado === "listo") {
    return (
      <div className="w-full max-w-xl rounded-2xl bg-brand-paper px-6 py-14 text-center text-brand-ink md:px-10 md:py-16">
        <div className="mx-auto size-16 text-brand-green">
          <OutlineIcon name="cubo" />
        </div>
        <p className="mt-6 text-sm font-bold tracking-[0.16em] text-brand-green uppercase">Listo</p>
        <h2 className="font-titulo mt-3 text-4xl md:text-5xl">Tu lugar quedó anotado</h2>
        <p className="mx-auto mt-4 max-w-sm text-lg leading-relaxed text-brand-ink/80">
          Te escribimos pronto para contarte cómo entrar. Revisa tu correo.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={enviar}
      noValidate
      className="relative w-full max-w-xl rounded-2xl bg-brand-paper px-6 py-8 text-brand-ink md:px-10 md:py-12"
    >
      <p className="text-sm font-bold tracking-[0.16em] text-brand-green uppercase">
        Desde el 15 de enero de 2027
      </p>
      <h2 className="font-titulo mt-3 text-4xl leading-[1.05] md:text-5xl">Reserva tu lugar</h2>
      <p className="mt-4 text-lg leading-relaxed text-brand-ink/80">
        Siete sesiones en grupo y cupo limitado. Te escribimos para contarte cómo entrar.
      </p>

      <div className="mt-10 space-y-6">
        <label className={LABEL}>
          Nombre
          <input
            name="nombre"
            required
            autoComplete="given-name"
            placeholder="Tu nombre"
            className={FIELD}
          />
        </label>
        <label className={LABEL}>
          Apellido
          <input
            name="apellido"
            required
            autoComplete="family-name"
            placeholder="Tu apellido"
            className={FIELD}
          />
        </label>
        <label className={LABEL}>
          Cédula
          <input
            name="cedula"
            required
            inputMode="numeric"
            autoComplete="off"
            minLength={5}
            maxLength={15}
            pattern="[A-Za-z0-9]{5,15}"
            placeholder="Tu número de documento"
            className={FIELD}
          />
        </label>
        <label className={LABEL}>
          Código del país
          <select name="codigo" required defaultValue="CO" className={FIELD}>
            {PAISES.map(([code, name, dial]) => (
              <option key={code} value={code}>
                {name} {dial}
              </option>
            ))}
          </select>
        </label>
        <label className={LABEL}>
          Celular
          <input
            name="celular"
            required
            inputMode="tel"
            autoComplete="tel-national"
            placeholder="300 000 0000"
            className={FIELD}
          />
        </label>
        <label className={LABEL}>
          Correo
          <input
            name="correo"
            type="email"
            required
            autoComplete="email"
            placeholder="tu@correo.com"
            className={FIELD}
          />
        </label>
        <label className={LABEL}>
          ¿Qué esperas del programa?
          <textarea
            name="espera"
            required
            rows={4}
            placeholder="Cuéntanos en una frase qué quieres llevarte"
            className={FIELD}
          />
        </label>
      </div>

      <fieldset className="mt-8">
        <legend className={LABEL}>¿Cómo prefieres pagar?</legend>
        <div className="mt-3 grid gap-3">
          {PAGOS.map((opcion) => {
            const activo = pago === opcion;
            return (
              <label
                key={opcion}
                className={cn(
                  "flex cursor-pointer items-center justify-between rounded-2xl border-2 px-5 py-4 text-lg font-semibold transition-colors",
                  activo
                    ? "border-brand-green bg-brand-mint text-brand-ink"
                    : "border-brand-violet/15 bg-white text-brand-ink hover:border-brand-violet/40",
                )}
              >
                <input
                  type="radio"
                  name="pago"
                  value={opcion}
                  required
                  checked={activo}
                  onChange={() => setPago(opcion)}
                  className="sr-only"
                />
                {opcion}
                <span
                  aria-hidden
                  className={cn("text-brand-green", activo ? "opacity-100" : "opacity-0")}
                >
                  ✓
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {pago === "Otro" ? (
        <label className={cn(LABEL, "mt-6")}>
          ¿Cuál?
          <input name="cual" required placeholder="Por ejemplo, Nequi" className={FIELD} />
        </label>
      ) : null}

      <label className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden>
        Sitio web
        <input name="sitio" tabIndex={-1} autoComplete="off" />
      </label>

      {mensaje ? (
        <p role="status" className="mt-6 text-lg text-brand-violet">
          {mensaje}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={estado === "enviando"}
        className="mt-8 w-full rounded-2xl bg-brand-mint px-8 py-5 text-base font-bold tracking-[0.12em] text-brand-ink uppercase transition-transform duration-200 hover:-translate-y-0.5 disabled:opacity-60"
      >
        {estado === "enviando" ? "Enviando" : "Reservar mi lugar"}
      </button>
    </form>
  );
}
