/**
 * Contenido de las páginas de producto (propuesta aprobada).
 * Lo que aún está por definir con Dani (formato, duración, inversión) se
 * omite en vez de mostrar un marcador.
 */
export type ContenidoProducto = {
  hero: string;
  paraQuien: string;
  incluye: string;
  comoFunciona: string;
  cta: string;
  /** Enlace secundario opcional junto a Hablemos. */
  extra?: { to: "/test-ingles" | "/test-deformado" | "/ingles/test"; label: string };
};

export const CONTENIDO: Record<string, ContenidoProducto> = {
  "libro-deformacion-autentica": {
    hero: "Cómo deformarse sin perder el eje.",
    paraQuien:
      "Para quien sostiene grupos y siente que repite lo que una vez funcionó. Para quien ya tiene herramientas y sospecha que el problema no es aprender otra.",
    incluye:
      "La idea que recorre todo el trabajo de Dani: una práctica viva se tuerce para seguir siendo fiel. Preguntas para mirar tu propia práctica.",
    comoFunciona:
      "Lo lees a tu ritmo. Lo llevas a la sala. Vuelves a él cuando el plan se rompe. El libro acompaña, no sustituye la sala.",
    cta: "¿Quieres saber cuándo sale o llevarlo a tu equipo? Hablemos.",
  },
  "mapa-de-actividades-portatiles": {
    hero: "Recursos con criterio de uso, no un recetario.",
    paraQuien:
      "Para quien diseña y sostiene sesiones con grupos y quiere decidir mejor qué llevar a la sala, y qué dejar en la maleta.",
    incluye:
      "Actividades que llegan con su criterio de uso: qué sostienen, qué rompen, cuándo no sacarlas.",
    comoFunciona:
      "Lees la sala primero. Buscas en el mapa lo que esa situación pide. Decides si la sacas o no. Es un punto de partida, no un destino.",
    cta: "¿Quieres el mapa para ti o para tu equipo? Hablemos.",
  },
  "flow-learning": {
    hero: "Diseña el ritmo del grupo, no el del PowerPoint.",
    paraQuien:
      "Para quien ya tiene contenido sólido y siente que lo que falla es el pulso. Para equipos de formación que quieren que la experiencia no se quede en la anécdota ni en la teoría.",
    incluye:
      "Una forma de construir experiencias de aprendizaje que respiran con quienes están en la sala. Una secuencia que entra por el juego, pasa por la experiencia y cierra en sentido.",
    comoFunciona:
      "Partimos de tu contenido. Miramos dónde se cae la sala. Rediseñamos el arco para que el grupo se mueva. Aquí no se toma nota, se toma parte.",
    cta: "¿Tienes una sesión que no respira? Hablemos.",
  },
  seeing: {
    hero: "Interacciones grupales (SEEING). La experiencia como maestra, aplicada a grupos.",
    paraQuien:
      "Para quien guía grupos y quiere dejar de depender del plan. Para líderes que necesitan leer la sala antes de mover a su equipo.",
    incluye:
      "Un recorrido para leer la interacción, decidir con criterio e intervenir, o no, cuando el equipo se sale del plan. Situaciones reales: la sala se calla, alguien monopoliza, estalla un conflicto, se acaba el tiempo.",
    comoFunciona:
      "Vivimos la experiencia. Paramos a mirar lo que pasó. Lo convertimos en criterio para la próxima sala. Te doy el mapa, la brújula y la incomodidad necesaria para que te muevas.",
    cta: "¿Quieres llevar SEEING a tu equipo o entrar a la próxima cohorte? Hablemos.",
  },
  "talk-to-me": {
    hero: "Hablar sin traducir primero: práctica real, en voz alta.",
    paraQuien:
      "Para quien sabe inglés y se frena cuando el trabajo aprieta. Para quien lidera, negocia o se reúne en otra lengua.",
    incluye:
      "Acompañamiento uno a uno sobre tu práctica real: reuniones, negociación, liderazgo. Menos clases sueltas, más presencia.",
    comoFunciona:
      "Traes la conversación que tienes esta semana. La practicamos en voz alta. El error no cuesta aquí, para que no te cueste allá.",
    cta: "¿No sabes por dónde empezar? Haz el test de inglés o hablemos.",
    extra: { to: "/ingles/test", label: "Test diagnóstico" },
  },
  being: {
    hero: "Interactions in groups (BEING). Inglés de negocio practicado en grupo, en interacción real.",
    paraQuien:
      "Para equipos que trabajan en inglés y se callan en las reuniones. Para quien necesita intervenir, discrepar y tomar turno sin traducir primero.",
    incluye: "Práctica en sala: turnos, desacuerdos y la capacidad de intervenir.",
    comoFunciona:
      "El grupo se pone en situación. Hablamos. Paramos a mirar qué pasó en la interacción. Volvemos a intentarlo. El inglés de negocio se sostiene en grupo.",
    cta: "¿Tu equipo necesita esto? Hablemos.",
  },
  "delivering-presentations": {
    hero: "Sostén la sala en inglés cuando el plan se tuerce.",
    paraQuien:
      "Para quien tiene que presentar en inglés y teme el momento en que alguien interrumpe.",
    incluye:
      "Trabajo en estructura, cuerpo y respuesta. Práctica de preguntas difíciles e interrupciones.",
    comoFunciona:
      "Traes tu presentación. La ensayamos como si fuera el día. Alguien interrumpe. Aprendes a seguir. Una presentación no es un texto leído en voz alta.",
    cta: "¿Tienes una presentación en el calendario? Hablemos.",
  },
  "english-interview": {
    hero: "Ensaya la conversación que importa, no un guion.",
    paraQuien:
      "Para quien tiene una entrevista en inglés cerca y no quiere llegar con respuestas memorizadas.",
    incluye:
      "Simulación de la entrevista real: ritmo, silencios, cómo sostener una pregunta difícil.",
    comoFunciona:
      "Nos cuentas a qué te presentas. Simulamos la entrevista. Revisamos dónde te sales de la conversación. Repetimos. Sales con criterio, no con un guion que se rompe al primer desvío.",
    cta: "¿Cuándo es tu entrevista? Hablemos.",
  },
};
