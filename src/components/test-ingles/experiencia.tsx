import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { PAISES } from "@/lib/test-deformacion/paises";
import {
  GRAMMAR_AYUDA,
  INSTRUCCIONES,
  LECTURA_1,
  LECTURA_1_AYUDA,
  LECTURA_1_TITULO,
  LECTURA_2,
  LECTURA_2_AYUDA,
  LECTURA_2_TITULO,
  OPINION,
  OPINION_AYUDA,
  PREGUNTAS,
  TITULO,
  type OpcionId,
} from "@/lib/test-ingles/preguntas";
import {
  MAX_AUDIO_ENVIO,
  MAX_AUDIO_SEGUNDOS,
  errorPesaDemasiado,
  mensajeErrorEnvio,
  nombreArchivoAudio,
  opcionesGrabacion,
  restriccionesMicrofono,
} from "@/lib/test-ingles/audio";
import { cn } from "@/lib/utils";

const FIELD =
  "mt-2 w-full rounded-2xl border-2 border-brand-violet/15 bg-white px-5 py-4 text-lg text-brand-ink outline-none placeholder:text-brand-ink/35 focus:border-brand-violet";
const LABEL = "block text-base font-semibold text-brand-ink";
type Fase = "datos" | "preguntas" | "voz" | "resultado";
type Fuente = "speech" | "typed";

type Resultado = {
  objetivo: number;
  voz: number | null;
  total: number | null;
  nivel: string | null;
  siguiente: string;
  sustento: string;
  vozPendiente: boolean;
  gramaticaB2: boolean;
  aciertosAltos: number;
  cta: { slug: "talk-to-me" | "english-interview"; label: string } | null;
};

type SpeechRec = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  start: () => void;
  stop: () => void;
  onresult: ((ev: SpeechResultEvent) => void) | null;
  onerror: (() => void) | null;
};

type SpeechResultEvent = {
  resultIndex: number;
  results: ArrayLike<{ isFinal: boolean; 0: { transcript: string } }>;
};

function reconocimiento(): (new () => SpeechRec) | null {
  const w = window as Window & {
    SpeechRecognition?: new () => SpeechRec;
    webkitSpeechRecognition?: new () => SpeechRec;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

export function TestInglesExperiencia() {
  const [fase, setFase] = useState<Fase>("datos");
  const [indice, setIndice] = useState(0);
  const [respuestas, setRespuestas] = useState<Partial<Record<number, OpcionId>>>({});
  const [audio, setAudio] = useState<Blob | null>(null);
  const [audioUrl, setAudioUrl] = useState("");
  const [grabando, setGrabando] = useState(false);
  const [segundos, setSegundos] = useState(0);
  const [transcript, setTranscript] = useState("");
  const [fuente, setFuente] = useState<Fuente>("typed");
  const [puedeHablar, setPuedeHablar] = useState(false);
  const [error, setError] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [resultado, setResultado] = useState<Resultado | null>(null);
  const [datos, setDatos] = useState({
    nombre: "",
    apellido: "",
    codigo: "CO",
    celular: "",
    correo: "",
    pais: "Colombia",
    consentimiento: false,
    sitio: "",
  });
  const recorder = useRef<MediaRecorder | null>(null);
  const trozos = useRef<Blob[]>([]);
  const habla = useRef<SpeechRec | null>(null);
  const timer = useRef<number>(0);

  useEffect(() => {
    setPuedeHablar(reconocimiento() !== null);
    return () => {
      window.clearInterval(timer.current);
      if (audioUrl) URL.revokeObjectURL(audioUrl);
    };
  }, [audioUrl]);

  const pregunta = PREGUNTAS[indice];
  const progreso =
    fase === "datos"
      ? 0
      : fase === "voz"
        ? 92
        : fase === "resultado"
          ? 100
          : ((indice + 1) / 28) * 88;

  async function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!audio) {
      setError("Graba o sube tu nota de voz antes de enviar.");
      return;
    }
    if (!transcript.trim()) {
      setFuente("typed");
      setError("Escribe exactamente lo que dijiste.");
      return;
    }
    const paisCodigo = PAISES.find((p) => p[0] === datos.codigo);
    if (audio.size > MAX_AUDIO_ENVIO) {
      setError(errorPesaDemasiado());
      return;
    }
    const cuerpo = new FormData();
    cuerpo.set("sitio", datos.sitio);
    const nombre =
      audio instanceof File && audio.name
        ? audio.name
        : nombreArchivoAudio(audio.type || "audio/webm");
    cuerpo.set("audio", audio, nombre);
    cuerpo.set(
      "payload",
      JSON.stringify({
        nombre: datos.nombre,
        apellido: datos.apellido,
        codigo: paisCodigo?.[2] ?? "",
        celular: datos.celular,
        correo: datos.correo,
        pais: datos.pais,
        consentimiento: datos.consentimiento,
        respuestas,
        transcript,
        transcriptSource: fuente,
        transcript_source: fuente,
        durationSec: segundos,
      }),
    );
    setEnviando(true);
    setError("");
    try {
      const response = await fetch("/api/test-ingles", { method: "POST", body: cuerpo });
      let data: { ok?: boolean; error?: unknown; resultado?: Resultado } | undefined;
      try {
        data = (await response.json()) as { ok?: boolean; error?: unknown; resultado?: Resultado };
      } catch {
        console.error("test-ingles: respuesta no JSON", response.status);
        setError(
          response.status === 413
            ? errorPesaDemasiado()
            : "No pudimos enviar el test. Revisa tu conexión e inténtalo de nuevo.",
        );
        return;
      }
      if (!response.ok || !data.ok || !data.resultado) {
        console.error("test-ingles", response.status, data);
        setError(mensajeErrorEnvio(response, data));
        return;
      }
      setResultado(data.resultado);
      setFase("resultado");
    } catch (error) {
      console.error("test-ingles", error);
      setError("No pudimos enviar el test. Revisa tu conexión e inténtalo de nuevo.");
    } finally {
      setEnviando(false);
    }
  }

  function elegir(id: OpcionId) {
    if (!pregunta) return;
    setRespuestas((prev) => ({ ...prev, [pregunta.n]: id }));
  }

  function siguientePregunta() {
    if (!pregunta || !respuestas[pregunta.n]) return;
    if (indice >= PREGUNTAS.length - 1) setFase("voz");
    else setIndice((n) => n + 1);
  }

  async function grabar() {
    setError("");
    const stream = await navigator.mediaDevices.getUserMedia(restriccionesMicrofono());
    const rec = new MediaRecorder(stream, opcionesGrabacion());
    trozos.current = [];
    rec.ondataavailable = (ev) => {
      if (ev.data.size) trozos.current.push(ev.data);
    };
    rec.onstop = () => {
      stream.getTracks().forEach((track) => track.stop());
      const blob = new Blob(trozos.current, { type: rec.mimeType || "audio/webm" });
      if (audioUrl) URL.revokeObjectURL(audioUrl);
      setAudio(blob);
      setAudioUrl(URL.createObjectURL(blob));
      setGrabando(false);
      if (blob.size > MAX_AUDIO_ENVIO) setError(errorPesaDemasiado());
      window.clearInterval(timer.current);
      habla.current?.stop();
    };
    recorder.current = rec;
    rec.start();
    setSegundos(0);
    setGrabando(true);
    setTranscript("");
    timer.current = window.setInterval(() => {
      setSegundos((s) => {
        if (s + 1 >= MAX_AUDIO_SEGUNDOS) {
          rec.stop();
          return MAX_AUDIO_SEGUNDOS;
        }
        return s + 1;
      });
    }, 1000);

    const Ctor = reconocimiento();
    if (Ctor) {
      const recHabla = new Ctor();
      recHabla.lang = "en-US";
      recHabla.continuous = true;
      recHabla.interimResults = true;
      setFuente("speech");
      recHabla.onresult = (ev) => {
        let dicho = "";
        for (let i = 0; i < ev.results.length; i++) {
          dicho += ev.results[i]?.[0]?.transcript ?? "";
        }
        if (dicho.trim()) {
          setTranscript(dicho.trim());
          setFuente("speech");
        }
      };
      recHabla.onerror = () => {
        setPuedeHablar(false);
        setFuente("typed");
      };
      habla.current = recHabla;
      try {
        recHabla.start();
      } catch {
        setPuedeHablar(false);
        setFuente("typed");
      }
    } else {
      setFuente("typed");
    }
  }

  function detener() {
    if (recorder.current?.state === "recording") recorder.current.stop();
  }

  function regrabar() {
    if (audioUrl) URL.revokeObjectURL(audioUrl);
    setAudio(null);
    setAudioUrl("");
    setSegundos(0);
    setTranscript("");
    setFuente(puedeHablar ? "speech" : "typed");
  }

  async function subir(file: File | undefined) {
    if (!file) return;
    if (file.size > MAX_AUDIO_ENVIO) {
      setError(errorPesaDemasiado());
      return;
    }
    const url = URL.createObjectURL(file);
    const duracion = await new Promise<number>((resolve) => {
      const elemento = new Audio();
      elemento.preload = "metadata";
      elemento.onloadedmetadata = () => resolve(elemento.duration);
      elemento.onerror = () => resolve(0);
      elemento.src = url;
    });
    if (duracion > MAX_AUDIO_SEGUNDOS + 1) {
      URL.revokeObjectURL(url);
      setError("La nota no puede durar más de 90 segundos.");
      return;
    }
    if (audioUrl) URL.revokeObjectURL(audioUrl);
    setAudio(file);
    setAudioUrl(url);
    setSegundos(Math.round(duracion || 0));
    setFuente("typed");
    setTranscript("");
    setError("");
  }

  return (
    <div className="relative z-20 mx-auto max-w-2xl px-5 pb-28 md:px-0">
      <div className="mb-8 h-2 overflow-hidden rounded-full bg-brand-violet/15">
        <div className="h-full rounded-full bg-brand-green" style={{ width: `${progreso}%` }} />
      </div>

      {fase === "datos" ? (
        <form
          className="rounded-2xl bg-white px-6 py-8 text-brand-ink md:px-10 md:py-10"
          onSubmit={(e) => {
            e.preventDefault();
            const form = new FormData(e.currentTarget);
            if (form.get("consentimiento") !== "si") {
              setError("Marca el consentimiento para continuar.");
              return;
            }
            setDatos({
              nombre: String(form.get("nombre") ?? ""),
              apellido: String(form.get("apellido") ?? ""),
              codigo: String(form.get("codigo") ?? "CO"),
              celular: String(form.get("celular") ?? ""),
              correo: String(form.get("correo") ?? ""),
              pais: String(form.get("pais") ?? ""),
              consentimiento: true,
              sitio: String(form.get("sitio") ?? ""),
            });
            setError("");
            setFase("preguntas");
          }}
        >
          <h2 className="font-titulo text-3xl leading-tight md:text-4xl">{TITULO}</h2>
          <p className="mt-4 text-lg leading-relaxed text-brand-ink/80">{INSTRUCCIONES}</p>
          <div className="mt-8 space-y-5">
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
                placeholder="tu@correo.com"
                className={FIELD}
              />
            </label>
            <label className={LABEL}>
              País
              <select name="pais" required defaultValue="Colombia" className={FIELD}>
                {PAISES.map(([code, name]) => (
                  <option key={code} value={name}>
                    {name}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex items-start gap-3 text-base leading-relaxed">
              <input
                name="consentimiento"
                type="checkbox"
                value="si"
                required
                className="mt-1 size-5 accent-brand-green"
              />
              Acepto que mi nota de voz y mis respuestas sean evaluadas por inteligencia artificial
              y revisadas por Dani.
            </label>
          </div>
          {error ? <p className="mt-4 text-brand-violet">{error}</p> : null}
          <button
            type="submit"
            className="mt-8 w-full rounded-2xl bg-brand-mint py-5 text-base font-bold tracking-[0.12em] uppercase"
          >
            Empezar
          </button>
          <input
            name="sitio"
            tabIndex={-1}
            autoComplete="off"
            className="absolute -left-[9999px]"
            aria-hidden
          />
        </form>
      ) : null}

      {fase === "preguntas" && pregunta ? (
        <div className="rounded-2xl bg-white px-6 py-8 text-brand-ink md:px-10">
          <p className="text-sm font-bold tracking-[0.16em] text-brand-green uppercase">
            {pregunta.parte === "grammar"
              ? "Part 1. Grammar"
              : pregunta.parte === "reading1"
                ? "Part 2. Reading 1"
                : "Part 3. Reading 2"}
            {" · "}
            {pregunta.n} / 28
          </p>
          {pregunta.parte === "grammar" ? (
            <p className="mt-4 text-base leading-relaxed text-brand-ink/80">{GRAMMAR_AYUDA}</p>
          ) : (
            <div className="mt-4">
              <p className="font-titulo text-2xl">
                {pregunta.parte === "reading1" ? LECTURA_1_TITULO : LECTURA_2_TITULO}
              </p>
              <p className="mt-2 text-base text-brand-ink/70">
                {pregunta.parte === "reading1" ? LECTURA_1_AYUDA : LECTURA_2_AYUDA}
              </p>
              <div className="mt-4 space-y-3 rounded-2xl bg-brand-paper p-4 text-base leading-relaxed">
                {(pregunta.parte === "reading1" ? LECTURA_1 : LECTURA_2).map((parrafo) => (
                  <p key={parrafo}>{parrafo}</p>
                ))}
              </div>
            </div>
          )}
          <h2 className="font-titulo mt-6 text-2xl md:text-3xl">{pregunta.prompt}</h2>
          <div className="mt-6 grid gap-3">
            {pregunta.options.map((opcion) => (
              <button
                key={opcion.id}
                type="button"
                onClick={() => elegir(opcion.id)}
                className={cn(
                  "rounded-2xl border-2 px-5 py-4 text-left text-lg",
                  respuestas[pregunta.n] === opcion.id
                    ? "border-brand-green bg-brand-mint"
                    : "border-brand-violet/15 bg-white",
                )}
              >
                <span className="mr-2 font-bold uppercase">{opcion.id}.</span>
                {opcion.text}
              </button>
            ))}
          </div>
          <div className="mt-8 flex gap-3">
            <button
              type="button"
              className="rounded-2xl border-2 border-brand-violet/20 px-5 py-4 font-bold"
              onClick={() => (indice === 0 ? setFase("datos") : setIndice((n) => n - 1))}
            >
              Atrás
            </button>
            <button
              type="button"
              disabled={!respuestas[pregunta.n]}
              onClick={siguientePregunta}
              className="flex-1 rounded-2xl bg-brand-mint py-4 font-bold tracking-[0.12em] uppercase disabled:opacity-50"
            >
              Siguiente
            </button>
          </div>
        </div>
      ) : null}

      {fase === "voz" ? (
        <form onSubmit={enviar} className="rounded-2xl bg-white px-6 py-8 text-brand-ink md:px-10">
          <p className="text-sm font-bold tracking-[0.16em] text-brand-green uppercase">
            Parte 4. Your opinion
          </p>
          <h2 className="font-titulo mt-3 text-2xl md:text-3xl">{OPINION}</h2>
          <p className="mt-4 text-lg leading-relaxed">{OPINION_AYUDA}</p>
          <p className="mt-6 font-titulo text-4xl">{formato(segundos)}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            {!grabando ? (
              <button
                type="button"
                onClick={grabar}
                className="rounded-2xl bg-brand-violet px-5 py-4 font-bold text-brand-paper"
              >
                Grabar
              </button>
            ) : (
              <button
                type="button"
                onClick={detener}
                className="rounded-2xl bg-brand-green px-5 py-4 font-bold text-brand-paper"
              >
                Detener
              </button>
            )}
            <button
              type="button"
              onClick={regrabar}
              className="rounded-2xl border-2 border-brand-violet/20 px-5 py-4 font-bold"
            >
              Volver a grabar
            </button>
          </div>
          <label className={cn(LABEL, "mt-6")}>
            O sube un audio de 90 segundos o menos
            <input
              type="file"
              accept="audio/*"
              className="mt-2 block w-full text-base"
              onChange={(ev) => subir(ev.target.files?.[0])}
            />
          </label>
          {audioUrl ? <audio className="mt-4 w-full" controls src={audioUrl} /> : null}
          {fuente === "speech" ? (
            <p
              className="mt-6 rounded-2xl bg-brand-paper p-4 text-base leading-relaxed"
              aria-readonly
            >
              {transcript || "La transcripción aparece aquí mientras hablas. Solo lectura."}
            </p>
          ) : (
            <label className={cn(LABEL, "mt-6")}>
              Escribe exactamente lo que dijiste
              <textarea
                value={transcript}
                maxLength={600}
                required
                rows={5}
                onChange={(ev) => {
                  setTranscript(ev.target.value);
                  setFuente("typed");
                }}
                className={FIELD}
              />
            </label>
          )}
          <DatosOcultos />
          {error ? <p className="mt-4 text-brand-violet">{error}</p> : null}
          <div className="mt-8 flex gap-3">
            <button
              type="button"
              className="rounded-2xl border-2 border-brand-violet/20 px-5 py-4 font-bold"
              onClick={() => setFase("preguntas")}
            >
              Atrás
            </button>
            <button
              type="submit"
              disabled={enviando}
              className="flex-1 rounded-2xl bg-brand-mint py-4 font-bold tracking-[0.12em] uppercase disabled:opacity-50"
            >
              {enviando ? "Enviando" : "Enviar test"}
            </button>
          </div>
        </form>
      ) : null}

      {fase === "resultado" && resultado ? (
        <div className="rounded-2xl bg-white px-6 py-10 text-brand-ink md:px-10">
          <p className="text-sm font-bold tracking-[0.16em] text-brand-green uppercase">
            Resultado
          </p>
          <h2 className="font-titulo mt-3 text-4xl">
            {resultado.total === null ? `${resultado.objetivo} / 28` : `${resultado.total} / 40`}
          </h2>
          {resultado.total === null ? (
            <p className="mt-2 text-sm text-brand-ink/70">
              Gramática y lectura. La nota de voz queda pendiente.
            </p>
          ) : null}
          {resultado.nivel ? <p className="mt-4 text-xl font-semibold">{resultado.nivel}</p> : null}
          <p className="mt-4 text-lg leading-relaxed">{resultado.sustento}</p>
          {resultado.siguiente ? (
            <p className="mt-4 text-lg font-semibold">{resultado.siguiente}</p>
          ) : null}
          <p className="mt-6 text-sm leading-relaxed text-brand-ink/70">
            Este resultado es un filtro diagnóstico, no una certificación.
          </p>
          {resultado.cta ? (
            <Link
              to="/ingles/$slug"
              params={{ slug: resultado.cta.slug }}
              className="mt-8 inline-flex rounded-2xl bg-brand-mint px-6 py-4 font-bold tracking-[0.12em] uppercase"
            >
              {resultado.cta.label}
            </Link>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

function DatosOcultos() {
  return (
    <input
      name="sitio"
      tabIndex={-1}
      autoComplete="off"
      className="absolute -left-[9999px]"
      aria-hidden
    />
  );
}

function formato(total: number) {
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}
