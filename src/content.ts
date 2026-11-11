export const site = {
  name: "Dani Jiménez",
  tagline: "De la dinámica que no funciona al criterio que sí interviene.",
  axis: ["interacción", "criterio", "intervenir"] as const,
};

// La navegación principal recorre la home nueva: cada enlace baja a la
// sección que nombra. Las páginas internas (líneas, test, contacto) se
// enlazan desde el contenido, no desde la barra.
export const navLinks = [
  { to: "/", label: "Inicio", exact: true },
  { to: "/", hash: "linea-imv", label: "Interacciones" },
  { to: "/", hash: "linea-ingles", label: "Inglés" },
  { to: "/", hash: "como-trabajo", label: "Cómo trabajo" },
  { to: "/", hash: "dani", label: "Dani" },
  { to: "/herramientas", label: "Herramientas" },
  { to: "/", hash: "hablemos", label: "Hablemos" },
] as const;

export type ProductLine = "en" | "ix";

export type Product = {
  id: string;
  line: ProductLine;
  title: string;
  lede: string;
  body: string;
  to?: "/test-deformado" | "/test-ingles" | "/interacciones/programa";
  /** En grillas de productos, esta tarjeta ocupa dos columnas. */
  wide?: boolean;
  art?: string;
  /** Página de detalle: /interacciones/<slug> o /ingles/<slug>. */
  slug?: string;
  fullTitle?: string;
};

export const englishProducts: Product[] = [
  {
    id: "en-entrevistas",
    line: "en",
    title: "English Interview",
    lede: "Ensaya la conversación que importa, no un guion.",
    body: "Simulamos la entrevista real: ritmo, silencios, cómo sostener una pregunta difícil. Sales con criterio, no con un guion que se rompe al primer desvío.",
    art: "/cards/card_eng_interview.webp",
    slug: "english-interview",
  },
  {
    id: "en-coaching",
    line: "en",
    title: "Talk to Me",
    lede: "Hablar sin traducir primero: práctica real, en voz alta.",
    body: "Acompañamiento uno a uno sobre tu práctica real: reuniones, negociación, liderazgo en otra lengua. Menos clases sueltas, más presencia.",
    art: "/cards/card_eng_talk.webp",
    slug: "talk-to-me",
  },
  {
    id: "en-orales",
    line: "en",
    title: "Delivering Presentations",
    lede: "Sostén la sala en inglés cuando el plan se tuerce.",
    body: "Una presentación no es un texto leído en voz alta. Trabajamos estructura, cuerpo y la capacidad de responder cuando alguien interrumpe el guion.",
    art: "/cards/card_eng_presentations.webp",
    slug: "delivering-presentations",
  },
  {
    id: "en-being",
    line: "en",
    title: "Business English",
    lede: "Interactions in groups. Inglés de negocios.",
    body: "El inglés de negocio se sostiene en grupo: turnos, desacuerdos y la capacidad de intervenir sin traducir primero. BEING es esa práctica, en sala.",
    art: "/cards/card_eng_being.webp",
    slug: "being",
  },
];

export const programaProducto: Product = {
  id: "ix-programa",
  line: "ix",
  title: "Interacciones de Máximo Valor",
  lede: "Siete sesiones grupales sincrónicas. Exploramos mapas para entender las interacciones, usamos simulaciones para practicar y estrategias de persuasión para actuar.",
  body: "Siete sesiones grupales sincrónicas desde el 1 de diciembre.",
  art: "cubo",
  to: "/interacciones/programa",
  wide: true,
};

export const interaccionProducts: Product[] = [
  programaProducto,
  {
    id: "ix-libro",
    line: "ix",
    title: "Libro Deformación auténtica",
    lede: "Un hilo, no el centro: cómo deformarse sin perder el eje.",
    body: "Deformación no es el producto. Es la anotación que recorre el trabajo: la forma en que una práctica viva se tuerce para seguir siendo fiel. El libro acompaña; no sustituye la sala.",
    art: "/cards/card_imv_libro.webp",
    slug: "libro-deformacion-autentica",
  },
  {
    id: "ix-maletin",
    line: "ix",
    title: "Mapa de Actividades Portátiles",
    lede: "Recursos con criterio de uso, no un recetario.",
    body: "No es un recetario. Cada actividad llega con criterio de uso: qué sostiene, qué rompe, cuándo no sacarla. Un punto de partida, no un destino.",
    art: "/cards/card_imv_mapa.webp",
    slug: "mapa-de-actividades-portatiles",
  },
  {
    id: "ix-flow",
    line: "ix",
    title: "Flow Learning",
    lede: "Diseña el ritmo del grupo, no el del PowerPoint.",
    body: "Una forma de construir experiencias de aprendizaje que respiran con quienes están en la sala. Útil cuando el contenido ya lo tienes y lo que falla es el pulso.",
    art: "/cards/card_imv_flow.webp",
    slug: "flow-learning",
  },
  {
    id: "ix-lideres",
    line: "ix",
    title: "Secretos de la educación",
    lede: "Interacciones grupales (SEEING)",
    body: "Un recorrido para quien facilita grupos: leer la interacción, decidir con criterio e intervenir, o no, cuando el equipo se sale del plan.",
    art: "/cards/card_imv_seeing.webp",
    slug: "seeing",
  },
];

export const productsByLine: Record<ProductLine, Product[]> = {
  en: englishProducts,
  ix: interaccionProducts,
};

export type Tool = {
  id: string;
  name: string;
  what: string;
  forWhat: string;
  when: string;
};

export const tools: Tool[] = [
  {
    id: "ee",
    name: "Educación Experiencial",
    what: "Aprender haciendo, con una pausa para mirar lo que acaba de pasar.",
    forWhat: "Sacar a un grupo del discurso y devolverlo a la evidencia de su propia acción.",
    when: "Cuando ya se ha hablado demasiado y nadie ha movido nada.",
  },
  {
    id: "lsp",
    name: "LEGO SERIOUS PLAY",
    what: "Construir con las manos lo que cuesta decir con palabras.",
    forWhat:
      "Hacer visible un sistema, un conflicto o una visión que el grupo no logra verbalizar.",
    when: "Cuando la conversación gira en abstracto y hace falta una forma compartida.",
  },
  {
    id: "insights",
    name: "Insights Discovery",
    what: "Un lenguaje común para ver estilos de interacción, no para etiquetar personas.",
    forWhat: "Nombrar fricciones de equipo sin convertirlas en juicio de carácter.",
    when: "Cuando el grupo se tropieza una y otra vez con la misma forma de no escucharse.",
  },
  {
    id: "pausa",
    name: "Pausa Activa",
    what: "Interrumpir el piloto automático del cuerpo para que la mente pueda decidir.",
    forWhat: "Bajar la temperatura, recuperar atención o cambiar el ritmo de una sala agotada.",
    when: "Cuando la energía cayó y seguir empujando contenido solo empeora la sesión.",
  },
  {
    id: "wc",
    name: "World Café",
    what: "Rondas de conversación que cruzan mesas, no un plenario eterno.",
    forWhat: "Tejer sentido colectivo a partir de muchas voces, no de un orador.",
    when: "Cuando hay que pensar juntos un asunto vivo y el grupo es demasiado grande para un solo círculo.",
  },
  {
    id: "flow",
    name: "Flow Learning",
    what: "Una secuencia que entra por el juego, pasa por la experiencia y cierra en sentido.",
    forWhat:
      "Diseñar el pulso de un taller para que el grupo no se quede en la anécdota ni en la teoría.",
    when: "Cuando tienes contenido sólido y lo que falla es el arco de la experiencia.",
  },
  {
    id: "coaching",
    name: "Coaching",
    what: "Una conversación que devuelve preguntas, no un plan de acción prestado.",
    forWhat: "Acompañar a quien facilita o lidera para que vea su propio punto ciego.",
    when: "Cuando el problema ya no es la herramienta, sino quién la está usando y desde dónde.",
  },
];

export type Scenario = {
  id: string;
  short: string;
  label: string;
  text: string;
};

export const scenarios: Scenario[] = [
  {
    id: "silencio",
    short: "Silencio",
    label: "La sala se calla",
    text: "Nadie responde. El plan pedía lluvia de ideas. ¿Empujas otra pregunta o dejas que el silencio trabaje?",
  },
  {
    id: "monopolio",
    short: "Monopolio",
    label: "Alguien monopoliza",
    text: "Una voz llena el espacio. El resto asiente. ¿Cortas, redistribuyes o dejas que el grupo se haga cargo?",
  },
  {
    id: "conflicto",
    short: "Conflicto",
    label: "Estalla un conflicto",
    text: "Dos personas se tensan. El resto mira. Aquí no hay dinámica que tape lo que acaba de aparecer.",
  },
  {
    id: "energia",
    short: "Energía",
    label: "La energía cae",
    text: "Son las cuatro. El contenido sigue. Un energizer taparía el síntoma. ¿Eso es intervenir o huir?",
  },
  {
    id: "guion",
    short: "Plan",
    label: "El plan se rompe",
    text: "Lo que trajiste ya no sirve. El cliente mira el reloj. Criterio es saber qué soltar.",
  },
  {
    id: "pedido",
    short: "Pedido",
    label: "Piden una dinámica",
    text: "«¿Tienes algo para romper el hielo?» A veces la respuesta correcta es no.",
  },
  {
    id: "tiempo",
    short: "Tiempo",
    label: "Se acaba el tiempo",
    text: "Queda el cierre y sobran tres ejercicios. Cerrar bien es una intervención. Completar el guion, no.",
  },
  {
    id: "pregunta",
    short: "Pregunta",
    label: "La pregunta no funciona",
    text: "Reformular no es rendirse. Es leer que esa puerta no abre y buscar otra.",
  },
];

// Para cada escenario, qué de lo que hace Dani te sirve — no una dinámica más,
// sino el criterio (o el recurso) que sostiene ese momento. `href` apunta a la
// línea correspondiente para seguir leyendo.
export type ScenarioService = {
  service: string;
  fit: string;
  href: "/herramientas" | "/interacciones";
};

export const scenarioServices: Record<string, ScenarioService> = {
  silencio: {
    service: "Coaching",
    fit: "Leer si el silencio trabaja a favor o solo tapa algo, sin llenarlo por reflejo.",
    href: "/herramientas",
  },
  monopolio: {
    service: "Insights Discovery",
    fit: "Nombrar el estilo que copa la sala sin convertirlo en juicio de carácter.",
    href: "/herramientas",
  },
  conflicto: {
    service: "LEGO SERIOUS PLAY",
    fit: "Hacer visible el conflicto que el grupo no logra verbalizar.",
    href: "/herramientas",
  },
  energia: {
    service: "Pausa Activa",
    fit: "Cambiar el ritmo del cuerpo antes de empujar más contenido.",
    href: "/herramientas",
  },
  guion: {
    service: "Flow Learning",
    fit: "Rediseñar el pulso del grupo cuando lo que trajiste ya no sirve.",
    href: "/interacciones",
  },
  pedido: {
    service: "Maletín de Actividades Portátiles",
    fit: "Recursos con criterio de uso: qué sostienen, qué rompen, cuándo no sacarlos.",
    href: "/interacciones",
  },
  tiempo: {
    service: "Flow Learning",
    fit: "Diseñar el cierre como intervención, no completar el guion.",
    href: "/interacciones",
  },
  pregunta: {
    service: "Coaching",
    fit: "Ver que esa puerta no abre y encontrar otra con criterio, no por ensayo y error.",
    href: "/herramientas",
  },
};

export const pathSteps = [
  {
    name: "Diagnóstico",
    text: "Ver desde dónde estás facilitando, liderando o hablando. Sin receta. Sin venderte un programa.",
  },
  {
    name: "Práctica",
    text: "Intervenir en tu sala real, o en tu inglés real, con alguien que lee lo que tú no puedes ver.",
  },
  {
    name: "Desarrollo",
    text: "Sostener el criterio en el tiempo. No cinco cursos sueltos: un recorrido que se profundiza.",
  },
] as const;

export const audiences = [
  {
    id: "lideres",
    title: "Líderes",
    text: "Quienes sostienen equipos y necesitan leer la interacción, no solo cumplir la agenda.",
    cta: "Conversar",
    href: "/contacto",
  },
  {
    id: "coaches",
    title: "Coaches, facilitadores y formadores",
    text: "Quienes ya tienen herramientas y sospechan que el problema no es aprender otra.",
    cta: "Ver la línea",
    href: "/interacciones",
  },
  {
    id: "orgs",
    title: "Organizaciones",
    text: "Equipos que necesitan criterio compartido para intervenir cuando el plan ya no alcanza.",
    cta: "Escribir",
    href: "mailto:hola@danijimenez.com",
  },
] as const;

export const testQuestions = [
  {
    id: "q1",
    prompt: "Cuando una sesión se tuerce, lo primero que haces es…",
    options: [
      { id: "a", label: "Cambiar de dinámica", score: 0 },
      { id: "b", label: "Leer qué está pasando en la sala", score: 2 },
      { id: "c", label: "Seguir el plan para no perder el hilo", score: 1 },
    ],
  },
  {
    id: "q2",
    prompt: "Eliges una herramienta sobre todo porque…",
    options: [
      { id: "a", label: "Te sale bien y ya la tienes ensayada", score: 1 },
      { id: "b", label: "Encaja con este grupo, hoy", score: 2 },
      { id: "c", label: "Te la pidieron o está de moda", score: 0 },
    ],
  },
  {
    id: "q3",
    prompt: "La última vez que no interviniste fue porque…",
    options: [
      { id: "a", label: "No supe qué hacer", score: 0 },
      { id: "b", label: "El grupo se estaba sosteniendo solo", score: 2 },
      { id: "c", label: "Se acabó el tiempo", score: 1 },
    ],
  },
  {
    id: "q4",
    prompt: "«Deformación» en tu práctica suena a…",
    options: [
      { id: "a", label: "Algo que hay que corregir", score: 0 },
      { id: "b", label: "Adaptarte sin perder el eje", score: 2 },
      { id: "c", label: "Un concepto que no usas", score: 1 },
    ],
  },
  {
    id: "q5",
    prompt: "Si mañana no pudieras usar ninguna dinámica conocida…",
    options: [
      { id: "a", label: "Improvisaría con lo que hay en la sala", score: 2 },
      { id: "b", label: "Acortaría o cancelaría", score: 0 },
      { id: "c", label: "Pediría otra herramienta", score: 1 },
    ],
  },
] as const;

export function testResult(score: number) {
  if (score >= 8) {
    return {
      title: "El criterio ya está. Falta sostenerlo.",
      body: "Respondes desde la sala, no desde el catálogo. El riesgo ahora no es la falta de herramientas: es no darte permiso de intervenir, o de no hacerlo, cuando más duele.",
    };
  }
  if (score >= 5) {
    return {
      title: "Estás a medio camino entre el guion y la sala.",
      body: "A veces lees lo que pasa. A veces te aferras a lo que funciona. La deformación auténtica empieza cuando dejas que la interacción tuerza el plan sin que pierdas el eje.",
    };
  }
  return {
    title: "La dinámica te está sosteniendo a ti.",
    body: "No es un juicio. Es una foto: cuando aprieta, vuelves al recurso conocido. El siguiente paso no es otra técnica. Es mirar la interacción hasta que el criterio pueda intervenir.",
  };
}

// Diagnóstico de la línea de inglés: no es un examen de gramática. Mira
// desde dónde hablas cuando el trabajo aprieta.
export const englishTestQuestions = [
  {
    id: "e1",
    prompt: "En una reunión en inglés, cuando no encuentras la palabra exacta…",
    options: [
      { id: "a", label: "Te callas y esperas a que pase tu turno", score: 0 },
      { id: "b", label: "Rodeas: explicas la idea con otras palabras", score: 2 },
      { id: "c", label: "La dices en español y sigues", score: 1 },
    ],
  },
  {
    id: "e2",
    prompt: "Antes de escribir un correo importante en inglés…",
    options: [
      { id: "a", label: "Lo escribes en español y lo traduces entero", score: 0 },
      { id: "b", label: "Piensas directamente en inglés, aunque salga imperfecto", score: 2 },
      { id: "c", label: "Estructura en inglés, relleno traducido", score: 1 },
    ],
  },
  {
    id: "e3",
    prompt: "Cuando alguien habla rápido en una call y pierdes el hilo…",
    options: [
      { id: "a", label: "Finges seguirlo y lo revisas después", score: 0 },
      { id: "b", label: "Pides que lo repita, sin drama", score: 2 },
      { id: "c", label: "Reconstruyes desde las palabras que pillaste", score: 1 },
    ],
  },
  {
    id: "e4",
    prompt: "Presentando en inglés, si una frase se tuerce a mitad…",
    options: [
      { id: "a", label: "Te bloqueas y se nota", score: 0 },
      { id: "b", label: "Rehaces la frase y sigues como si nada", score: 2 },
      { id: "c", label: "Pausa larga, y retomas", score: 1 },
    ],
  },
  {
    id: "e5",
    prompt: "Tu relación con el error al hablar inglés es…",
    options: [
      { id: "a", label: "Evitarlo, aunque eso te deje fuera de la conversación", score: 0 },
      { id: "b", label: "Usarlo: prefiero decirlo torpe a no decirlo", score: 2 },
      { id: "c", label: "Depende de quién escuche", score: 1 },
    ],
  },
] as const;

export function englishTestResult(score: number) {
  if (score >= 8) {
    return {
      title: "Hablas desde la conversación, no desde la traducción.",
      body: "El inglés no es tu freno: cuando se tuerce, rodeas y sigues. El siguiente trabajo no es más vocabulario: es ensayar las conversaciones que de verdad importan, con alguien que las sostenga contigo.",
    };
  }
  if (score >= 5) {
    return {
      title: "Hablas mejor de lo que te dices.",
      body: "Funcionas, pero te cuesta: traduces partes, mides a quién escuchas, evitas el error cuando puedes. Lo que te falta no es nivel. Es práctica real en voz alta, donde el error no cueste.",
    };
  }
  return {
    title: "El freno no es el vocabulario.",
    body: "Cuando aprieta, te sales de la conversación: te callas, traduces, finges el hilo. No es un problema de inglés: es lo que te dices a ti mismo al hablarlo. Eso sí se entrena.",
  };
}

export const figures = [
  { n: "26", l: "años de práctica" },
  { n: "6", l: "países" },
  { n: "+400", l: "procesos acompañados" },
] as const;

// Home nueva: los dos caminos. Los nombres y etiquetas identifican cada
// línea sin depender del color.
export type CaminoProducto = {
  nombre: string;
  lede: string;
  art: string;
  slug: string;
  /** Tarjeta ancha: dos columnas en la grilla de la línea. */
  wide?: boolean;
  fullTitle?: string;
  /** Etiqueta pequeña encima del nombre. */
  sobre?: string;
};

export type Camino = {
  id: "en" | "ix";
  nombre: string;
  claim: string;
  sub: string;
  ctaTest?: string;
  testTo?: "/test-ingles" | "/test-deformado";
  lineTo: "/ingles" | "/interacciones";
  lineLabel: string;
  productos: CaminoProducto[];
};

// IMV va primero en todo el sitio (decisión de Dani): el orden de este
// array ordena las secciones de la home.
export const caminos: Camino[] = [
  {
    id: "ix",
    nombre: "Interacciones de Máximo Valor",
    claim: "Liderar no se aprende acumulando técnicas.",
    sub: "Repetir lo que una vez funcionó también deforma.",
    lineTo: "/interacciones",
    lineLabel: "Ver la línea",
    productos: [
      {
        nombre: "Interacciones de Máximo Valor",
        lede: "Siete sesiones grupales sincrónicas. Exploramos mapas para entender las interacciones, usamos simulaciones para practicar y estrategias de persuasión para actuar.",
        art: "cubo",
        slug: "programa",
        wide: true,
      },
      {
        nombre: "Libro Deformación Auténtica",
        lede: "Cómo deformarse sin perder el eje.",
        art: "/cards/card_imv_libro.webp",
        slug: "libro-deformacion-autentica",
      },
      {
        nombre: "Mapa de Actividades Portátiles",
        lede: "Recursos con criterio de uso, no un recetario.",
        art: "/cards/card_imv_mapa.webp",
        slug: "mapa-de-actividades-portatiles",
      },
      {
        nombre: "Flow Learning",
        lede: "Diseña el ritmo del grupo, no el del PowerPoint.",
        art: "/cards/card_imv_flow.webp",
        slug: "flow-learning",
      },
      {
        nombre: "Secretos de la educación",
        lede: "Interacciones grupales (SEEING)",
        art: "/cards/card_imv_seeing.webp",
        slug: "seeing",
      },
    ],
  },
  {
    id: "en",
    nombre: "Interactions in English",
    claim: "Sabes inglés. Lo que te frena es lo que te dices a ti mismo.",
    sub: "Descubre qué te bloquea.",
    ctaTest: "Hacer el test",
    testTo: "/test-ingles",
    lineTo: "/ingles",
    lineLabel: "Ver la línea",
    productos: [
      {
        nombre: "English Interview",
        lede: "Ensaya la conversación que importa, no un guion.",
        art: "/cards/card_eng_interview.webp",
        slug: "english-interview",
      },
      {
        nombre: "Talk to Me",
        lede: "Hablar sin traducir primero: práctica real, en voz alta.",
        art: "/cards/card_eng_talk.webp",
        slug: "talk-to-me",
      },
      {
        nombre: "Delivering Presentations",
        lede: "Sostén la sala en inglés cuando el plan se tuerce.",
        art: "/cards/card_eng_presentations.webp",
        slug: "delivering-presentations",
      },
      {
        nombre: "Business English",
        lede: "Interactions in groups. Inglés de negocios.",
        art: "/cards/card_eng_being.webp",
        slug: "being",
      },
    ],
  },
];

export const orgs = [
  "Universidades",
  "ONG internacionales",
  "Equipos de innovación",
  "Escuelas de liderazgo",
  "Empresas B",
  "Administración pública",
] as const;

export const testimonios = [
  {
    pregunta: "¿Y si el problema no fuera la dinámica?",
    q: "Dejé de buscar dinámicas nuevas. Empecé a preguntarme para qué usaba las de siempre.",
    name: "Camila R.",
    a: "Facilitadora, Bogotá",
    photo: "/voces/camila.png",
  },
  {
    pregunta: "¿Qué pasa cuando la sala no responde?",
    q: "Nos enseñó a leer la sala. Eso no estaba en ningún manual que hubiéramos comprado.",
    name: "Elena M.",
    a: "Responsable de aprendizaje, Madrid",
    photo: "/voces/elena.png",
  },
] as const;
