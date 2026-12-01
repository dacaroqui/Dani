import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { OutlineIcon } from "@/components/site/outline-icon";
import { ArquetipoIlustracion } from "@/components/test-deformacion/arquetipo-ilustracion";
import {
  CIERRE,
  CONTACTO,
  ORDEN_PERFILES,
  PERFILES,
  PREGUNTAS,
  TEXTOS_FORMULARIO,
  TEXTOS_PORTADA,
  type PerfilClave,
} from "@/lib/test-deformacion/data";
import {
  CLAVE_LEAD,
  CLAVE_RESULTADO,
  borrarClavesTest,
  calcularPuntajes,
  correoValido,
  formatearMarcado,
  guardarJson,
  leerJson,
  nombreCompletoValido,
  resolverPerfil,
  telefonoValido,
  verificarClave,
  type LeadGuardado,
  type Puntajes,
} from "@/lib/test-deformacion/logic";
import { PAIS_POR_DEFECTO, PAISES } from "@/lib/test-deformacion/paises";
import { cn } from "@/lib/utils";
import { ModularCardTile } from "@/components/home/brand/modular";

type Paso = "portada" | "pregunta" | "formulario" | "resultado";

const CTA =
  "grain inline-flex items-center gap-3 bg-brand-mint px-8 py-4 text-sm font-bold tracking-[0.14em] text-brand-ink uppercase transition-transform duration-200 hover:-translate-y-1";

export function TestExperience() {
  const [paso, setPaso] = useState<Paso>("portada");
  const [indice, setIndice] = useState(0);
  const [respuestas, setRespuestas] = useState<(number | null)[]>(() =>
    Array(PREGUNTAS.length).fill(null),
  );
  const [elegida, setElegida] = useState<number | null>(null);
  const [puntajes, setPuntajes] = useState<Puntajes | null>(null);
  const [perfil, setPerfil] = useState<PerfilClave | null>(null);
  const [leadListo, setLeadListo] = useState(false);

  useEffect(() => {
    verificarClave();
    if (typeof window === "undefined") return;
    if (/[?&]reiniciar\b/.test(window.location.search)) {
      borrarClavesTest();
      window.history.replaceState({}, "", window.location.pathname);
      return;
    }
    // Siempre se entra por la portada y las preguntas: el resultado solo
    // aparece al terminar el test, aunque haya uno guardado de antes.
    const lead = leerJson<LeadGuardado>(CLAVE_LEAD);
    if (lead) setLeadListo(true);
  }, []);

  useEffect(() => {
    if (paso !== "pregunta") return;
    const onKey = (e: KeyboardEvent) => {
      const mapa: Record<string, number> = { 1: 0, 2: 1, 3: 2, a: 0, b: 1, c: 2 };
      const tecla = e.key.toLowerCase();
      if (tecla in mapa) {
        e.preventDefault();
        elegir(mapa[tecla] as number);
      } else if (tecla === "arrowleft" || tecla === "backspace") {
        e.preventDefault();
        atras();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const empezar = () => {
    setIndice(0);
    setRespuestas(Array(PREGUNTAS.length).fill(null));
    setElegida(null);
    setPaso("pregunta");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const elegir = (i: number) => {
    setElegida(i);
    const next = [...respuestas];
    next[indice] = i;
    setRespuestas(next);
    window.setTimeout(() => {
      if (indice < PREGUNTAS.length - 1) {
        setIndice((n) => n + 1);
        setElegida(next[indice + 1] ?? null);
      } else {
        const p = calcularPuntajes(next);
        setPuntajes(p);
        setPerfil(resolverPerfil(p));
        setPaso(leadListo ? "resultado" : "formulario");
        if (leadListo) {
          guardarJson(CLAVE_RESULTADO, {
            perfil: resolverPerfil(p),
            puntajes: p,
            fecha: Date.now(),
          });
        }
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 200);
  };

  const atras = () => {
    if (indice === 0) return;
    setIndice((n) => n - 1);
    setElegida(respuestas[indice - 1] ?? null);
  };

  const irAlResultado = () => {
    if (!puntajes) return;
    const clave = perfil ?? resolverPerfil(puntajes);
    setPerfil(clave);
    guardarJson(CLAVE_RESULTADO, { perfil: clave, puntajes, fecha: Date.now() });
    setPaso("resultado");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const repetir = () => {
    borrarClavesTest();
    setLeadListo(false);
    setPerfil(null);
    setPuntajes(null);
    empezar();
  };

  return (
    <div className="relative">
      {paso === "portada" ? <Portada onStart={empezar} /> : null}
      {paso === "pregunta" ? (
        <Pregunta
          indice={indice}
          elegida={elegida ?? respuestas[indice]}
          onElegir={elegir}
          onAtras={atras}
        />
      ) : null}
      {paso === "formulario" && puntajes && perfil ? (
        <Formulario
          yaHayLead={leadListo}
          perfil={perfil}
          puntajes={puntajes}
          respuestas={respuestas}
          onListo={(lead) => {
            if (lead) {
              guardarJson(CLAVE_LEAD, lead);
              setLeadListo(true);
            }
            irAlResultado();
          }}
        />
      ) : null}
      {paso === "resultado" && puntajes && perfil ? (
        <Resultado perfil={perfil} puntajes={puntajes} onRepetir={repetir} />
      ) : null}
    </div>
  );
}

function Portada({ onStart }: { onStart: () => void }) {
  return (
    <section className="relative mx-auto min-h-[70svh] max-w-[860px] px-5 pt-10 pb-28 md:px-10">
      <p className="eyebrow text-brand-green">{TEXTOS_PORTADA.kicker}</p>
      <h1 className="font-titulo mt-5 text-[clamp(2.6rem,10vw,5.2rem)] leading-[0.94]">
        {TEXTOS_PORTADA.titulo}
      </h1>
      <p className="mt-8 max-w-2xl text-lg font-medium text-brand-violet md:text-xl">
        {TEXTOS_PORTADA.subtitulo}
      </p>
      <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
        {TEXTOS_PORTADA.descripcion}
      </p>
      <button type="button" onClick={onStart} className={cn(CTA, "mt-10")}>
        {TEXTOS_PORTADA.boton}
        <span aria-hidden>→</span>
      </button>
      <p className="mt-16 text-sm text-muted-foreground">{TEXTOS_PORTADA.pie}</p>
    </section>
  );
}

function Pregunta({
  indice,
  elegida,
  onElegir,
  onAtras,
}: {
  indice: number;
  elegida: number | null | undefined;
  onElegir: (i: number) => void;
  onAtras: () => void;
}) {
  const pregunta = PREGUNTAS[indice];
  if (!pregunta) return null;
  const total = PREGUNTAS.length;
  const numero = indice + 1;
  return (
    <section
      className="relative mx-auto min-h-[70svh] max-w-[860px] px-5 pb-28 md:px-10"
      aria-live="polite"
    >
      <div className="flex items-end justify-between gap-4">
        <p className="font-titulo text-3xl tabular-nums text-brand-violet md:text-4xl">
          Pregunta {numero} de {total}
        </p>
      </div>
      <div className="mt-4 h-1.5 overflow-hidden bg-brand-lavender/30">
        <div
          className="h-full bg-brand-green transition-[width] duration-300"
          style={{ width: `${(numero / total) * 100}%` }}
        />
      </div>
      <h2 className="font-titulo mt-10 text-[clamp(1.7rem,5vw,2.6rem)] leading-[1.08]">
        {pregunta.texto}
      </h2>
      <div className="mt-8 flex flex-col gap-3">
        {pregunta.opciones.map((op, i) => (
          <button
            key={op.letra}
            type="button"
            aria-pressed={elegida === i}
            onClick={() => onElegir(i)}
            className="grain group relative flex overflow-hidden text-left outline-none transition-transform duration-200 hover:-translate-x-[-4px] focus-visible:-translate-x-[-4px]"
          >
            <span
              aria-hidden
              className={cn(
                "w-2 shrink-0 bg-brand-violet/15 transition-colors duration-200",
                i === 0 &&
                  "group-hover:bg-brand-violet group-focus-visible:bg-brand-violet group-aria-pressed:bg-brand-violet",
                i === 1 &&
                  "group-hover:bg-brand-green group-focus-visible:bg-brand-green group-aria-pressed:bg-brand-green",
                i === 2 &&
                  "group-hover:bg-brand-lavender group-focus-visible:bg-brand-lavender group-aria-pressed:bg-brand-lavender",
              )}
            />
            <span className="flex flex-1 items-start gap-4 bg-[#ece8f6] px-5 py-5 transition-colors duration-200 group-aria-pressed:bg-[#e4ddef] md:px-6">
              <span className="font-titulo w-8 text-2xl text-brand-violet">{op.letra}</span>
              <span className="text-base leading-relaxed md:text-lg">{op.texto}</span>
            </span>
          </button>
        ))}
      </div>
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onAtras}
          hidden={indice === 0}
          className="text-sm font-bold tracking-[0.16em] uppercase text-brand-violet underline-offset-4 hover:underline"
        >
          Anterior
        </button>
        <p className="text-sm text-muted-foreground">
          También puedes responder con las teclas 1, 2 y 3
        </p>
      </div>
    </section>
  );
}

function Formulario({
  onListo,
  yaHayLead,
  perfil,
  puntajes,
  respuestas,
}: {
  yaHayLead: boolean;
  onListo: (lead: LeadGuardado | null) => void;
  perfil: PerfilClave;
  puntajes: Puntajes;
  respuestas: (number | null)[];
}) {
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [pais, setPais] = useState(PAIS_POR_DEFECTO);
  const [telefono, setTelefono] = useState("");
  const [consiente, setConsiente] = useState(false);
  const [error, setError] = useState("");
  const [enviando, setEnviando] = useState(false);

  const enviar = async (e: React.FormEvent) => {
    e.preventDefault();
    const nom = nombre.trim().replace(/\s+/g, " ");
    const mail = correo.trim();
    if (!nom) return setError("Escribe tu nombre y apellido.");
    if (!nombreCompletoValido(nom))
      return setError("Falta el apellido: escribe tu nombre completo.");
    if (!correoValido(mail)) return setError("Revisa tu correo: parece incompleto.");
    if (!telefonoValido(telefono)) {
      return setError("Revisa tu número de teléfono, sin el indicativo del país.");
    }
    if (!consiente) return setError("Necesitamos tu autorización para guardar tus datos.");
    setError("");
    setEnviando(true);
    const lead: LeadGuardado = { nombre: nom, correo: mail, pais, telefono };
    const detalle = PREGUNTAS.map((pregunta, i) => {
      const indice = respuestas[i];
      const opcion = indice === null || indice === undefined ? undefined : pregunta.opciones[indice];
      return {
        numero: pregunta.numero,
        letra: opcion?.letra ?? "",
        texto: opcion?.texto ?? "",
        perfil: opcion?.perfil ?? "",
      };
    });
    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...lead,
          perfil,
          puntajes,
          respuestas: detalle,
        }),
      });
      if (!response.ok) {
        console.error("Lead", response.status, await response.text());
      }
    } catch (error) {
      console.error("Lead", error);
    } finally {
      setEnviando(false);
      onListo(lead);
    }
  };

  return (
    <section className="relative mx-auto max-w-[720px] px-5 pb-28 md:px-10">
      <p className="eyebrow text-brand-green">{TEXTOS_FORMULARIO.kicker}</p>
      <h2 className="font-titulo mt-4 text-4xl md:text-5xl">{TEXTOS_FORMULARIO.titulo}</h2>
      <p className="mt-5 text-lg text-muted-foreground">{TEXTOS_FORMULARIO.bajada}</p>
      {yaHayLead ? (
        <button
          type="button"
          onClick={() => onListo(null)}
          className="mt-6 text-sm font-bold tracking-[0.12em] text-brand-violet uppercase underline-offset-4 hover:underline"
        >
          Ya dejaste tus datos. Ver mi resultado
        </button>
      ) : null}
      <form onSubmit={enviar} noValidate className="card-marca grain mt-10 space-y-5 p-6 md:p-8">
        <label className="block">
          <span className="eyebrow">{TEXTOS_FORMULARIO.etiquetaNombre}</span>
          <input
            className="mt-2 w-full border border-brand-violet/25 bg-brand-paper px-4 py-3"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            autoComplete="name"
          />
        </label>
        <label className="block">
          <span className="eyebrow">{TEXTOS_FORMULARIO.etiquetaCorreo}</span>
          <input
            type="email"
            className="mt-2 w-full border border-brand-violet/25 bg-brand-paper px-4 py-3"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            autoComplete="email"
          />
        </label>
        <div>
          <span className="eyebrow">{TEXTOS_FORMULARIO.etiquetaTelefono}</span>
          <div className="mt-2 grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-2">
            <select
              aria-label={TEXTOS_FORMULARIO.etiquetaPais}
              className="border border-brand-violet/25 bg-brand-paper px-3 py-3"
              value={pais}
              onChange={(e) => setPais(e.target.value)}
            >
              {PAISES.map(([code, nombrePais, ind]) => (
                <option key={code} value={code}>
                  {nombrePais} ({ind})
                </option>
              ))}
            </select>
            <input
              type="tel"
              placeholder="300 123 4567"
              className="border border-brand-violet/25 bg-brand-paper px-4 py-3"
              value={telefono}
              onChange={(e) => setTelefono(e.target.value)}
              autoComplete="tel-national"
            />
          </div>
        </div>
        <label className="flex items-start gap-3 text-sm leading-relaxed">
          <input
            type="checkbox"
            className="mt-1 h-4 w-4 accent-brand-green"
            checked={consiente}
            onChange={(e) => setConsiente(e.target.checked)}
          />
          <span>{TEXTOS_FORMULARIO.etiquetaConsentimiento}</span>
        </label>
        {error ? (
          <p className="text-sm font-semibold text-brand-violet" role="alert">
            {error}
          </p>
        ) : null}
        <button type="submit" className={CTA} disabled={enviando}>
          {enviando ? "Enviando…" : TEXTOS_FORMULARIO.boton}
        </button>
        <p className="text-sm text-muted-foreground">{TEXTOS_FORMULARIO.privacidad}</p>
      </form>
    </section>
  );
}

function Resultado({
  perfil,
  puntajes,
  onRepetir,
}: {
  perfil: PerfilClave;
  puntajes: Puntajes;
  onRepetir: () => void;
}) {
  const p = PERFILES[perfil];
  const maximo = Math.max(puntajes.arquitecto, puntajes.salvavidas, puntajes.tecnico);
  const ejes: PerfilClave[] = ["arquitecto", "salvavidas", "tecnico"];
  return (
    <article className="relative mx-auto max-w-[860px] px-5 pb-28 md:px-10">
      <p className="eyebrow text-brand-green">Tu resultado</p>
      <div className="mt-6 flex flex-col gap-8 md:flex-row md:items-end">
        <div className="grain relative flex aspect-square w-full max-w-[280px] shrink-0 items-center justify-center overflow-hidden rounded-2xl text-brand-mint md:w-[240px]">
          <ModularCardTile
            aspect={1}
            family="violet"
            crest="green"
            className="absolute inset-0 h-full w-full"
          />
          <ArquetipoIlustracion perfil={perfil} alt={p.nombre} className="relative z-[1] w-[58%]" />
        </div>
        <div className="min-w-0 flex-1">
          <h2 className="font-titulo text-[clamp(2.4rem,8vw,4.4rem)] leading-[0.96]">{p.nombre}</h2>
          <p className="mt-4 text-sm font-bold tracking-[0.16em] text-brand-violet uppercase">
            {p.etiqueta}
          </p>
          <p className="mt-6 max-w-2xl text-xl font-medium text-brand-ink md:text-2xl">{p.frase}</p>
        </div>
      </div>

      <div className="mt-20 space-y-16 md:space-y-20">
        {p.secciones.map((sec) => {
          const pregunta = sec.titulo === "La pregunta que te toca";
          return (
            <section
              key={sec.titulo}
              className={cn(
                "relative pl-5",
                pregunta && "grain surface-mint py-8 pr-6 text-brand-ink md:pl-8",
              )}
            >
              <span
                aria-hidden
                className={cn(
                  "absolute top-0 bottom-0 left-0 w-1.5",
                  pregunta ? "bg-brand-green" : "bg-brand-violet",
                )}
              />
              <h3 className="font-titulo text-2xl md:text-3xl">{sec.titulo}</h3>
              {sec.parrafos.map((par) => (
                <p
                  key={par.slice(0, 40)}
                  className="mt-4 text-base leading-relaxed md:text-lg"
                  dangerouslySetInnerHTML={{ __html: formatearMarcado(par) }}
                />
              ))}
            </section>
          );
        })}
      </div>

      <section className="card-marca grain mt-24 p-6 md:p-8">
        <h3 className="font-titulo text-2xl">Tu distribución</h3>
        <div className="mt-6 space-y-4">
          {ejes.map((c) => {
            const valor = puntajes[c as PerfilBaseSafe];
            return (
              <div key={c} className="grid grid-cols-[7.5rem_1fr_2rem] items-center gap-3">
                <span className="text-sm font-bold">{PERFILES[c].nombre.replace("El ", "")}</span>
                <div className="h-3 bg-brand-lavender/25">
                  <div
                    className={cn("h-full", valor === maximo ? "surface-green" : "surface-violet")}
                    style={{ width: `${(valor / 12) * 100}%` }}
                  />
                </div>
                <span className="text-right font-titulo tabular-nums">{valor}</span>
              </div>
            );
          })}
        </div>
        <p className="mt-4 text-sm text-muted-foreground">
          Sobre 12 respuestas. No es un puntaje de desempeño: es dónde se concentraron tus reflejos.
        </p>
      </section>

      <section className="mt-24">
        <h3 className="font-titulo text-2xl">Los cuatro arquetipos</h3>
        <div className="grain relative mt-5 flex flex-col gap-5 overflow-hidden rounded-2xl p-6 text-brand-paper md:flex-row md:items-center md:p-8">
          <ModularCardTile
            aspect={3.5}
            family="violet"
            crest="green"
            className="absolute inset-0 h-full w-full"
          />
          <div className="relative z-[1] hidden h-24 w-24 shrink-0 text-brand-mint md:block">
            <ArquetipoIlustracion perfil={perfil} />
          </div>
          <div className="relative z-[1] flex-1">
            <p className="font-titulo text-xl">Documento completo en PDF</p>
            <p className="mt-2 text-sm leading-relaxed opacity-90">
              Los cuatro perfiles enteros, con sus preguntas, prácticas y técnicas. Para leerlo con
              calma o compartirlo con tu equipo.
            </p>
          </div>
          <a
            className={cn(CTA, "relative z-[1]")}
            href="/los-cuatro-arquetipos.pdf"
            download="Los cuatro arquetipos - FACTOS.pdf"
          >
            Descargar el PDF
          </a>
        </div>
      </section>

      <section className="mt-24">
        <h3 className="font-titulo text-2xl">Los otros tres perfiles</h3>
        <ul className="mt-6 grid gap-4">
          {ORDEN_PERFILES.filter((c) => c !== perfil).map((c, i) => (
            <li
              key={c}
              className="grain group relative overflow-hidden rounded-2xl p-5 text-brand-paper transition-transform duration-500 ease-out hover:scale-[1.01] md:p-7"
            >
              <ModularCardTile
                aspect={3.5}
                family={i % 2 === 0 ? "violet" : "green"}
                crest={i % 2 === 0 ? "green" : "violet"}
                className="absolute inset-0 h-full w-full"
              />
              <div className="relative z-[1] flex items-center gap-5 md:gap-7">
                <ArquetipoIlustracion
                  perfil={c}
                  className="h-14 w-14 shrink-0 text-brand-mint md:h-20 md:w-20"
                  alt={PERFILES[c].nombre}
                />
                <div>
                  <p className="font-titulo text-xl md:text-2xl">{PERFILES[c].nombre}</p>
                  <p className="mt-2 text-sm leading-relaxed opacity-90 md:text-base">
                    {PERFILES[c].resumen}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="grain relative mt-24 overflow-hidden rounded-2xl p-8 text-brand-paper md:p-10 [&>*:not(svg)]:relative [&>*:not(svg)]:z-[1]">
        <ModularCardTile
          aspect={1.6}
          family="green"
          crest="violet"
          className="absolute inset-0 h-full w-full"
        />
        <div className="h-16 w-16 text-brand-mint md:h-20 md:w-20">
          <OutlineIcon name="test" />
        </div>
        <h3 className="mt-6 font-titulo text-3xl md:text-4xl">{CIERRE.titulo}</h3>
        {CIERRE.parrafos.map((par) => (
          <p key={par.slice(0, 24)} className="mt-4 max-w-2xl text-base leading-relaxed md:text-lg">
            {par}
          </p>
        ))}
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-brand-mint">
          El siguiente paso natural es Interacciones de Máximo Valor: la línea donde este
          diagnóstico se vuelve práctica.
        </p>
        <Link to="/interacciones" className={cn(CTA, "mt-8")}>
          Ver Interacciones de Máximo Valor
        </Link>
        <ul className="mt-8 space-y-2 text-sm md:text-base">
          <li>
            Correo:{" "}
            <a className="underline underline-offset-4" href={`mailto:${CONTACTO.correo}`}>
              {CONTACTO.correo}
            </a>
          </li>
          <li>
            WhatsApp:{" "}
            <a
              className="underline underline-offset-4"
              href={CONTACTO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {CONTACTO.whatsapp}
            </a>
          </li>
        </ul>
        <a
          href={CONTACTO.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 block rounded-xl border border-brand-paper/30 p-4 transition-colors hover:bg-brand-ink/15"
        >
          <p className="font-titulo text-lg">{CONTACTO.nombre}</p>
          <p className="text-sm text-brand-paper/80">{CONTACTO.organizacion}</p>
          <p className="mt-2 text-sm font-bold tracking-[0.12em] uppercase">
            Haz clic aquí: LinkedIn
          </p>
        </a>
      </section>

      <button
        type="button"
        onClick={onRepetir}
        className="mt-10 text-sm font-bold tracking-[0.16em] text-brand-violet uppercase underline-offset-4 hover:underline"
      >
        Repetir el diagnóstico
      </button>
    </article>
  );
}

type PerfilBaseSafe = "arquitecto" | "salvavidas" | "tecnico";
