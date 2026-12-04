import { CONTACT_EMAIL, CONTACT_LINKEDIN } from "@/content";

export type PerfilBase = "arquitecto" | "salvavidas" | "tecnico";
export type PerfilClave = PerfilBase | "generalista";

export const CONTACTO = {
  nombre: "Dani Jiménez",
  organizacion: "FACTOS, Formación y Desarrollo",
  correo: CONTACT_EMAIL,
  linkedin: CONTACT_LINKEDIN,
  whatsapp: "+57 317 403 0448",
  whatsappUrl: "https://wa.me/573174030448",
};

export const TEXTOS_PORTADA = {
  kicker: "Autodiagnóstico de liderazgo",
  titulo: "¿Qué tan deformado estás?",
  subtitulo:
    "Quien lleva tiempo liderando equipos o sosteniendo interacciones desarrolla una deformación profesional. No es un defecto: es el atajo que tu oficio te enseñó a tomar. El problema es que los atajos se vuelven invisibles.",
  descripcion:
    "12 preguntas. Unos 4 minutos. No hay respuestas correctas y no sirve de nada quedar bien: el test solo funciona si eliges lo que de verdad haces, no lo que sabes que deberías hacer.",
  boton: "Empezar",
  pie: "Este test es una herramienta de reflexión profesional, no un instrumento psicométrico validado.",
};

export const PREGUNTAS = [
  {
    numero: 1,
    texto:
      "Faltan 10 minutos para cerrar y el grupo abrió una conversación potente que no estaba en tu diseño.",
    opciones: [
      {
        letra: "A",
        texto:
          "No cierro el taller aún, de hecho me alargo. Al final esta conversación que está sucediendo es el taller.",
        perfil: "tecnico" as const,
      },
      {
        letra: "B",
        texto: "Intervengo con una síntesis brillante que conecte lo que dicen con mi agenda.",
        perfil: "salvavidas" as const,
      },
      {
        letra: "C",
        texto: "Cierro la conversación con elegancia: el diseño existe por algo.",
        perfil: "arquitecto" as const,
      },
    ],
  },
  {
    numero: 2,
    texto: "Se instala un silencio largo después de una pregunta tuya.",
    opciones: [
      {
        letra: "A",
        texto:
          'Uso la técnica de decir: "No todos al mismo tiempo" y luego reformulo la pregunta o les doy un ejemplo para orientarlos.',
        perfil: "salvavidas" as const,
      },
      {
        letra: "B",
        texto: "Miro el reloj mentalmente: este silencio me está comiendo la agenda.",
        perfil: "arquitecto" as const,
      },
      {
        letra: "C",
        texto:
          "Me doy cuenta de que ya estoy pensando en la siguiente actividad mientras ellos callan.",
        perfil: "tecnico" as const,
      },
    ],
  },
  {
    numero: 3,
    texto: "Un participante te hace una pregunta difícil que no sabes responder.",
    opciones: [
      {
        letra: "A",
        texto: "Respondo algo suficientemente bueno; no puedo quedarme en blanco frente al grupo.",
        perfil: "salvavidas" as const,
      },
      {
        letra: "B",
        texto:
          "La devuelvo al grupo, y mientras el grupo responde yo voy definiendo qué hacer luego.",
        perfil: "tecnico" as const,
      },
      {
        letra: "C",
        texto: "Prometo traer la respuesta mañana y sigo con lo planeado.",
        perfil: "arquitecto" as const,
      },
    ],
  },
  {
    numero: 4,
    texto: "¿Cómo preparas un taller que ya has dado muchas veces?",
    opciones: [
      {
        letra: "A",
        texto: "Casi no lo preparo: el cuerpo ya se lo sabe. Podría darlo dormido.",
        perfil: "tecnico" as const,
      },
      {
        letra: "B",
        texto:
          "Reviso cada slide y cada tiempo; que ya lo haya dado no es excusa para improvisar.",
        perfil: "arquitecto" as const,
      },
      {
        letra: "C",
        texto:
          "Pienso en qué momentos del taller me necesitan más y ensayo mis intervenciones clave.",
        perfil: "salvavidas" as const,
      },
    ],
  },
  {
    numero: 5,
    texto: "En medio de una actividad, notas que el grupo está resolviendo solo, sin ti.",
    opciones: [
      {
        letra: "A",
        texto: "Aprovecho para revisar mis notas de la siguiente sección.",
        perfil: "tecnico" as const,
      },
      {
        letra: "B",
        texto: 'Me acerco a los subgrupos "por si necesitan algo" y termino opinando.',
        perfil: "salvavidas" as const,
      },
      {
        letra: "C",
        texto: "Siento alivio: vamos en tiempo perfecto según el diseño.",
        perfil: "arquitecto" as const,
      },
    ],
  },
  {
    numero: 6,
    texto:
      'Un participante te dice al final: "es que usted lo explica tan bien que yo solo no habría llegado".',
    opciones: [
      {
        letra: "A",
        texto: "Me lo guardo como evidencia de que el taller funcionó.",
        perfil: "salvavidas" as const,
      },
      {
        letra: "B",
        texto:
          "Lo anoto como señal de que mi secuencia de actividades estuvo bien calibrada.",
        perfil: "arquitecto" as const,
      },
      {
        letra: "C",
        texto: "Lo escucho a medias; ya estoy empacando los materiales.",
        perfil: "tecnico" as const,
      },
    ],
  },
  {
    numero: 7,
    texto:
      'Te llega un feedback duro: "el taller se sintió como una máquina, todo perfecto pero sin alma".',
    opciones: [
      {
        letra: "A",
        texto: "Reviso qué actividad falló para ajustar el diseño.",
        perfil: "arquitecto" as const,
      },
      {
        letra: "B",
        texto: "Me duele en el ego: ¿cómo así, si yo me entregué todo el día?",
        perfil: "salvavidas" as const,
      },
      {
        letra: "C",
        texto: "No me sorprende del todo: hay días en que sostengo el grupo sin estar ahí.",
        perfil: "tecnico" as const,
      },
    ],
  },
  {
    numero: 8,
    texto: "¿Qué te dices camino a casa después de una interacción exigente?",
    opciones: [
      {
        letra: "A",
        texto: "Repaso cuántas veces me necesitaron y si estuve a la altura.",
        perfil: "salvavidas" as const,
      },
      {
        letra: "B",
        texto: "Repaso qué se salió del plan y cómo evitarlo la próxima.",
        perfil: "arquitecto" as const,
      },
      {
        letra: "C",
        texto: "Honestamente, ya voy pensando en otra cosa antes de arrancar el carro.",
        perfil: "tecnico" as const,
      },
    ],
  },
  {
    numero: 9,
    texto: "El cliente te pide cortar el taller de 8 horas a 4.",
    opciones: [
      {
        letra: "A",
        texto: "Negocio defendiendo la estructura: cada actividad tiene una razón de ser.",
        perfil: "arquitecto" as const,
      },
      {
        letra: "B",
        texto:
          "Acepto y decido que compensaré la mitad faltante con mi energía y mis intervenciones.",
        perfil: "salvavidas" as const,
      },
      {
        letra: "C",
        texto: "Acepto sin pelear: al final es un taller más, se hace lo que se puede.",
        perfil: "tecnico" as const,
      },
    ],
  },
  {
    numero: 10,
    texto: "En un ejercicio, dos participantes entran en un desacuerdo real, con emoción.",
    opciones: [
      {
        letra: "A",
        texto:
          "Le doy permiso a mi moderador interno para traducir, suavizar. El conflicto pasa por mis manos.",
        perfil: "salvavidas" as const,
      },
      {
        letra: "B",
        texto: "Encuadro el conflicto dentro de la actividad y les recuerdo la consigna.",
        perfil: "arquitecto" as const,
      },
      {
        letra: "C",
        texto: "Dejo que pase y sigo; no es mi conflicto, es de ellos.",
        perfil: "tecnico" as const,
      },
    ],
  },
  {
    numero: 11,
    texto: "¿Cuándo fue la última vez que un taller te cambió a ti?",
    opciones: [
      {
        letra: "A",
        texto:
          "Difícil saberlo: en el taller estoy tan ocupado sosteniendo al grupo que no me queda espacio para mí.",
        perfil: "salvavidas" as const,
      },
      {
        letra: "B",
        texto:
          "Honestamente, últimamente me ha pasado que los talleres son solo para los participantes, ya yo viví mi proceso.",
        perfil: "tecnico" as const,
      },
      {
        letra: "C",
        texto: "Cuando el taller sale como lo diseñé, esa satisfacción me basta.",
        perfil: "arquitecto" as const,
      },
    ],
  },
  {
    numero: 12,
    texto: 'Estás al frente del grupo y de repente "despiertas": llevas 20 minutos en piloto automático.',
    opciones: [
      {
        letra: "A",
        texto:
          "Nunca me pasa: mi diseño tiene tantos momentos marcados que no hay espacio para el piloto automático.",
        perfil: "arquitecto" as const,
      },
      {
        letra: "B",
        texto:
          "Me pasa, y lo disimulo bien: nadie lo nota porque mi presencia escénica lo cubre.",
        perfil: "salvavidas" as const,
      },
      {
        letra: "C",
        texto:
          "Me pasa más de lo que quisiera admitir. A veces mientras el grupo está en una dinámica yo me meto en mi celular a revisar algo.",
        perfil: "tecnico" as const,
      },
    ],
  },
];

export type Perfil = {
  clave: PerfilClave;
  nombre: string;
  etiqueta: string;
  frase: string;
  resumen: string;
  secciones: { titulo: string; parrafos: string[] }[];
};

export const PERFILES: Record<PerfilClave, Perfil> = {
  arquitecto: {
    clave: "arquitecto",
    nombre: "El Arquitecto",
    etiqueta: "Tu deformación dominante: la sobre-estructura",
    frase: "Preparas tanto que ya no te queda nada por descubrir en el salón.",
    resumen:
      "El diseño dejó de ser una herramienta para leer al grupo y se volvió el filtro por el que pasa todo: si algo cabe en la agenda existe, y si no cabe, no existe.",
    secciones: [
      {
        titulo: "En una frase, lo que te caracteriza, aunque te incomode",
        parrafos: [
          "La sobre-estructura no es preparar bien. Preparar bien es parte del oficio y nadie te está pidiendo que improvises. La deformación aparece cuando el diseño deja de ser una herramienta para leer al grupo y se convierte en el filtro por el que pasa todo lo que ocurre: si algo cabe en la agenda existe, y si no cabe, no existe. Ahí el plan dejó de servirte y empezaste a servirle tú.",
          "Es la deformación que más fácil se defiende, porque el resultado se ve profesional y a nadie se le ocurre reclamarle a quien lidera el espacio por ser demasiado organizado. Por eso puede crecer durante años sin que nadie te la señale, y termina volviéndose lo que la gente llama tu estilo.",
        ],
      },
      {
        titulo: "¿Cómo se ve desde afuera?",
        parrafos: [
          "Te ven preparado. Eso es cierto y no te lo va a quitar nadie. Pero también ven otra cosa, y esa no la ves tú.",
          'Ven tu cara cuando alguien se sale del guion. Es un cambio mínimo, medio segundo, y el grupo entero lo registra sin nombrarlo. Ven cómo miras el reloj sin mirar el reloj. Ven que cuando dices "excelente aporte" y sigues, ese aporte no le movió nada al taller. Ven que hay preguntas que reciben tu atención completa y otras que reciben tu amabilidad, y aprenden a distinguirlas rápido.',
          "Tú estás convencido de que eres flexible. Puedes dar ejemplos de veces que te saliste del plan, y son ciertos. Pero el grupo no te lee por tus excepciones, te lee por tu cuerpo, y tu cuerpo lleva ocho horas diciendo que aquí lo que manda es la secuencia. Lo que crees que decides sobre la marcha, lo decidiste hace semanas cuando armaste el diseño. En el salón no estás eligiendo: estás ejecutando algo que ya se eligió solo.",
        ],
      },
      {
        titulo: "Lo que le cuesta al grupo",
        parrafos: [
          "Un grupo aprende en veinte minutos qué se puede decir en un salón. Contigo aprenden que se puede decir todo lo que quepa en la actividad.",
          "Entonces empiezan a filtrar. No mienten, hacen algo más costoso: te traen la versión de su realidad que encaja con el ejercicio. Lo importante de verdad se lo cuentan al compañero en el café, porque intuyen que ahí sí hay tiempo. Participan bien. Contestan lo que se les pide. Nadie se queja. Y esa es exactamente la señal: los grupos que no se salen nunca del carril no es porque estén cómodos, es porque midieron el carril.",
          "El costo mayor es que nada inesperado puede pasar, y como nada inesperado pasa, nada se transforma, porque la transformación es por definición lo que no estaba en la agenda. Tus participantes aprenden a rendir bien en talleres. Salen diciendo que estuvo muy bien organizado, que es lo que se dice cuando no hay nada más que decir. Y tu cliente, que pagó por un cambio, recibió una jornada impecable.",
        ],
      },
      {
        titulo: "Lo que te cuesta a ti",
        parrafos: [
          "Vives cada taller dos veces, y la primera es la única que cuenta. Lo armas completo en tu cabeza días antes, y cuando llegas al salón ya no estás conduciendo la interacción: estás verificando. La jornada real se volvió el trámite de comprobar que la jornada imaginada estaba bien.",
          "Por eso hace años que no te pasa nada nuevo en un salón. Acumulas talleres pero no experiencia, porque la experiencia es lo que entra sin permiso, y tú tienes la puerta cerrada con llave desde la etapa de diseño.",
          "Y hay algo peor, que casi nadie de tu perfil admite: el miedo a lo imprevisto no baja con los años, sube. Cada taller exitoso refuerza que la estructura funciona, así que cada vez estructuras más. Tu reputación quedó atada a que nada falle, y eso no es solidez, es fragilidad con buena presentación. No puedes tener un día flojo. No puedes improvisar. Cargas con un salón entero sobre tus hombros ocho horas, y sales agotado de una manera que el descanso no cura, porque no es cansancio de trabajar: es cansancio de vigilar.",
        ],
      },
      {
        titulo: "La pregunta que te toca",
        parrafos: [
          "No te voy a preguntar si te estructuras demasiado, porque me vas a decir que no, y vas a tener razones. Ese no es el punto ciego.",
          "La pregunta es más incómoda y no se puede responder con opiniones: **¿qué sientes en el cuerpo, exactamente, en el segundo en que algo se sale del plan?**",
          "No qué piensas. Qué sientes, y dónde. Quienes lideran grupos describen a menudo algo en el pecho o en el estómago, un apuro que aparece antes de cualquier razonamiento. Eso es lo que hay que mirar, porque tus creencias sobre ti mismo pueden ser generosas, pero esa sensación no sabe mentir. Llega antes que tú.",
          "Y detrás de ella hay una segunda pregunta, que es la verdadera: **si esa sensación no estuviera, ¿seguirías diseñando así?** Si la respuesta es no, entonces tu diseño no está al servicio del aprendizaje del grupo. Está al servicio de que tú no tengas que sentir eso.",
        ],
      },
      {
        titulo: "Una práctica para tu próxima sesión",
        parrafos: [
          "Entrega la agenda. Literalmente: al arrancar, muéstrale al grupo el diseño completo, dile que hay tres bloques que se pueden mover, cortar o alargar, y pídeles que decidan ellos. No de mentiras, en serio. Y cuando decidan algo que te parezca peor que tu diseño, hazlo igual.",
          "Vas a querer negociar. Vas a encontrar razones técnicas excelentes para recuperar el control, y todas van a sonar profesionales. Esa voz es el objeto de estudio, no el consejero.",
          "Lo que tienes que llevarte no es el resultado del taller. Es esto: anota en qué minuto exacto sentiste el impulso de retomar el mando, y qué te dijiste para justificarlo. Escríbelo con las palabras precisas que usó tu cabeza. Eso que anotaste es el mecanismo completo, funcionando a plena luz, por primera vez visible.",
        ],
      },
      {
        titulo: "Una técnica para empezar mañana",
        parrafos: [
          "**Devuelve la decisión de agenda, no la tomes tú.**",
          'Cuando algo emerja y no estaba en el plan, en vez de decidir si lo sostienes o lo cierras, pregúntaselo al grupo en voz alta: "esto que se abrió no estaba en la agenda. ¿Seguimos con esto o volvemos a lo que traíamos?".',
          "Toma cinco segundos y cambia todo. Le devuelve al grupo la autoría sobre su propio proceso, te saca del papel de dueño del tiempo, y te obliga a escuchar una respuesta que no controlas. Además, te da un dato precioso: vas a descubrir que muchas veces el grupo elige volver a la agenda, y ahí vas a tener que preguntarte por qué te costaba tanto darles a elegir.",
        ],
      },
    ],
  },
  salvavidas: {
    clave: "salvavidas",
    nombre: "El Salvavidas",
    etiqueta: "Tu deformación dominante: la dependencia",
    frase: "Necesitas que te necesiten, y por eso tu grupo nunca aprende a no necesitarte.",
    resumen:
      "La ayuda dejó de responder a lo que el grupo necesita y empezó a responder a lo que necesitas tú: sentirte útil, comprobar que sin ti esto no habría pasado.",
    secciones: [
      {
        titulo: "En una frase, lo que te caracteriza, aunque te incomode",
        parrafos: [
          "La dependencia no es ayudar. Ayudar es exactamente lo que viniste a hacer. La deformación aparece cuando la ayuda deja de responder a lo que el grupo necesita y empieza a responder a lo que necesitas tú: sentirte útil, sentirte competente, comprobar que sin ti esto no habría pasado. La intención sigue siendo buena. El destinatario cambió.",
          "Es la más difícil de ver de las cuatro, porque se disfraza de generosidad y viene con aplauso incluido. Nadie le va a decir a alguien entregado al grupo que está dando de más. Al contrario: te lo van a agradecer, y ese agradecimiento es justo el que alimenta el ciclo.",
        ],
      },
      {
        titulo: "¿Cómo se ve desde afuera?",
        parrafos: [
          "Te ven generoso, cálido, incansable. También es cierto. Y también ven otra cosa.",
          "Ven que llegas antes de que te llamen. Que completas frases. Que la ayuda aparece medio segundo antes de que la pidan, tan rápido que ya nadie alcanza a saber si la necesitaba. Ven que cuando alguien empieza a resolver algo por su cuenta, te acercas. Ven que las historias del taller, casi todas, terminan siendo tuyas.",
          "Y ven algo más, que es lo que no vas a creer: **el grupo se da cuenta de que necesitas ser necesitado, y te lo concede**. Por amabilidad. Te hacen preguntas que ya podían responder. Te dejan salvarlos. Se ríen de tus chistes en el momento correcto. Terminan cuidándote a ti. En un salón donde la gente vino a aprender, la persona mejor atendida del día fuiste tú, y por eso saliste tan lleno.",
        ],
      },
      {
        titulo: "Lo que le cuesta al grupo",
        parrafos: [
          "Un grupo aprende rápido dónde está el recurso. Contigo aprende que el recurso eres tú, y deja de buscar adentro.",
          "Se vuelven espectadores de tu competencia. Cuando aparece una dificultad, hay medio segundo en el que alguien iba a intentarlo, y ese medio segundo lo ocupas tú. Multiplicado por ocho horas, son decenas de intentos que nunca ocurrieron. El grupo sale con la sensación de haber aprendido, y lo que aprendió fue a esperar. Nadie practicó sostener una duda. Nadie se equivocó lo suficiente. La única persona que trabajó de verdad hoy fue la que ya sabía hacerlo.",
          "Después te vas, y no queda nada operando. No porque el contenido fuera malo, sino porque el grupo nunca hizo la fuerza. Para tu cliente, esto significa que la capacidad no se instaló y que la próxima vez tiene que volver a llamarte. Parece buen negocio y es una trampa: te contratan como sostén, no como quien construye, y los sostenes son lo primero que se recorta cuando aprieta el presupuesto.",
        ],
      },
      {
        titulo: "Lo que te cuesta a ti",
        parrafos: [
          "Tu energía es el insumo del taller, y ese insumo se acaba. Los demás perfiles se cansan de trabajar; tú te vacías. Llegas a la casa sin nada para nadie más, y lo justificas diciendo que el oficio es así. El oficio no es así. El tuyo sí, porque lo montaste sobre tu propio cuerpo.",
          "Hay un costo más silencioso. Tu valor depende de que alguien te lo confirme. Eso significa que tu autoestima profesional está en manos de un grupo distinto cada semana, y que un taller donde nadie te agradece te deja un malestar que no sabes de dónde viene. No puedes tener un mal día. No puedes llegar bajo de energía, porque tu energía no es un estado tuyo: es el material con el que trabajas.",
          'Y hay algo que casi nunca se dice de tu perfil: el resentimiento. Esa sensación ocasional de "yo di todo y no lo valoraron", que aparece y te avergüenza. No es un defecto de carácter. Es la factura. El que da esperando que el otro le devuelva algo termina cobrando por dentro, aunque nunca lo diga en voz alta.',
          "Al final, y esto es lo más caro, dejaste de aprender de tus grupos. Nunca los ves en su versión capaz, siempre en la versión que te necesita, así que llevas años sin recibir nada de la gente con la que trabajas.",
        ],
      },
      {
        titulo: "La pregunta que te toca",
        parrafos: [
          "No te voy a preguntar si ayudas demasiado. Vas a decir que ayudas lo necesario, y me vas a contar un caso donde era verdad.",
          "La pregunta es al revés, y no se puede contestar con la versión pública de ti mismo: **¿qué recibes tú cada vez que alguien te necesita?**",
          "Algo recibes. Todo el mundo recibe algo. Hay una satisfacción precisa que aparece en el instante en que una cara se ilumina porque lo explicaste bien, y esa satisfacción tiene forma, tiene un lugar en el cuerpo y llega siempre. Es tan familiar que dejaste de notarla, como no se nota el ruido del ventilador hasta que lo apagan.",
          "Y encima hay una segunda, que es la que duele: **¿quién serías tú en ese salón si nadie te necesitara?** Si al imaginarlo aparece un vacío, ahí está la respuesta. No estás sosteniendo al grupo. El grupo te está sosteniendo a ti, y ninguno de los dos lo había dicho en voz alta.",
        ],
      },
      {
        titulo: "Una práctica para tu próxima sesión",
        parrafos: [
          "Un taller completo sin responder ni una sola pregunta directa.",
          "Ni una. Cada pregunta que te llegue, la devuelves al grupo y te quedas callado hasta que alguien la tome. Cada silencio, lo dejas correr entero. Cada subgrupo que esté trabajando, no lo visitas. Si nadie responde, esperas. Si el grupo se atasca, se queda atascado y tú aguantas.",
          'Va a ser más difícil de lo que suena, y no por el grupo: por lo que te va a pasar adentro. A los pocos minutos vas a sentir una urgencia física de intervenir, y tu cabeza va a producir un argumento perfectamente razonable para hacerlo ("es que este grupo sí necesita más andamiaje"). Ese argumento no es un análisis, es el síntoma hablando en primera persona.',
          "Lo que se lleva: durante ese taller vas a ver a un grupo resolver cosas que creías que no podía resolver, y vas a sentir algo que no es orgullo. Nómbralo. Escríbelo esa misma noche, sin maquillarlo. Ahí está todo lo que has estado tomando del grupo sin saberlo.",
        ],
      },
      {
        titulo: "Una técnica para empezar mañana",
        parrafos: [
          "**La pregunta va al grupo antes de ir a ti.**",
          'Regla fija: toda pregunta que te hagan, la repites en voz alta dirigida al grupo antes de contestar. "Juan pregunta cómo manejar una reunión donde nadie habla. ¿Quién ha estado ahí?". Y esperas. Diez segundos completos, contados, que se van a sentir eternos.',
          "En la mayoría de los casos alguien contesta, y esa respuesta vale más que la tuya porque viene de un par. Cuando nadie contesta, ahí sí respondes tú, y ya no es un rescate: es un aporte más dentro de una conversación que empezó siendo del grupo.",
          "Llévate el número: cuántas veces alcanzaste a contestar tú. Ese número, taller tras taller, es tu indicador más honesto.",
        ],
      },
    ],
  },
  tecnico: {
    clave: "tecnico",
    nombre: "El Técnico",
    etiqueta: "Tu deformación dominante: la desconexión",
    frase: "Conduces el espacio tan bien que ya no hace falta que estés.",
    resumen:
      "El oficio se volvió tan sólido que puede operar solo, sin ti adentro. La técnica pasó de ser tu herramienta a ser tu reemplazo.",
    secciones: [
      {
        titulo: "En una frase, lo que te caracteriza, aunque te incomode",
        parrafos: [
          "La desconexión no es falta de compromiso ni desinterés. Probablemente eres de los que más se prepararon y más años llevan haciendo esto. La deformación aparece cuando el oficio se vuelve tan sólido que puede operar solo, sin ti adentro, y entonces empiezas a delegarle jornadas enteras sin darte cuenta. La técnica pasó de ser tu herramienta a ser tu reemplazo.",
          "Tiene una particularidad cruel: es la única de las cuatro que no se puede detectar desde adentro mientras ocurre. No hay señal de alarma, no hay incomodidad, no hay error. Solo esos momentos raros en que despiertas en la mitad de una actividad y no sabes hace cuánto no estabas.",
        ],
      },
      {
        titulo: "¿Cómo se ve desde afuera?",
        parrafos: [
          "Impecable. Y nadie se queja. Ese es exactamente el problema.",
          "Lo que ven es un oficio funcionando sin fricción. Las preguntas salen en el momento correcto, las transiciones no se sienten, el manejo del salón es de alguien que lleva años. No hay un error que señalar. Pero si le preguntas a un participante dos semanas después qué se llevó, va a decirte que quien conducía el espacio era muy bueno, y no va a poder decirte una sola cosa que tú dijiste.",
          "Porque lo que también ven, aunque no sepan nombrarlo, es que ahí adentro había un oficio y no había una persona. Los grupos distinguen perfectamente entre ser atendidos y ser acompañados, incluso cuando no tienen las palabras. Lo notan en cosas mínimas: que preguntas cómo están y sigues antes de que terminen de contestar; que tus ejemplos son de otros grupos; que tu escucha es correcta y llega hasta cierta profundidad exacta, siempre la misma, como si hubiera un tope.",
          "Y tú, mientras tanto, estás seguro de haber estado ahí. Es lo más difícil de aceptar de este perfil: **la ausencia no se siente por dentro**. Solo se descubre después, cuando despiertas en la mitad de una actividad y no sabes cuánto tiempo estuviste afuera.",
        ],
      },
      {
        titulo: "Lo que le cuesta al grupo",
        parrafos: [
          "El grupo recibe un buen taller y no recibe un encuentro. La diferencia no se puede argumentar, pero cualquiera que haya vivido las dos cosas sabe cuál le tocó.",
          "Lo más caro es esto: la presencia no se enseña, se contagia, y no puedes contagiar lo que no tienes puesto. Entonces el grupo te copia. Participan con corrección, responden lo esperado, nadie arriesga nada. No es que no quieran: es que nadie trae lo que de verdad le pesa a un salón donde no hay a quién traérselo. Se produce una jornada entera de intercambio en la que nadie estuvo del todo.",
          "Y como no hubo riesgo, no hubo aprendizaje. Lo que se aprende de verdad siempre entra por una grieta, y las grietas solo se abren cuando alguien confía en que hay una persona del otro lado sosteniendo.",
        ],
      },
      {
        titulo: "Lo que te cuesta a ti",
        parrafos: [
          "Llevas años acumulando talleres y ninguno te acumula a ti. Tu hoja de vida crece y tu experiencia no, porque para que algo se vuelva experiencia hay que haber estado ahí cuando pasó. Sumas el mismo año una y otra vez.",
          "El oficio dejó de darte placer y no sabes exactamente cuándo. Lo llamas madurez profesional, lo llamas oficio, lo llamas ya no emocionarse por cualquier cosa. Pero si te sientas a mirarlo sin adornos, lo que hay es aburrimiento crónico, y llevas tanto tiempo con él que lo confundiste con tu personalidad.",
          "Después está el vacío del final del día. Todo salió bien, el cliente quedó contento, y hay algo que no cuadra y que ni siquiera intentas nombrar porque no tiene sentido quejarse de un día exitoso. Eso que no cuadra es simple: fue un buen día en tu vida profesional y tú no lo viviste.",
          "Y esta es la cuenta larga: cada taller conducido desde el oficio es un día de tu vida que ocurrió sin ti. Multiplícalo por los años que llevas y por los que te quedan. El desgaste de quien sostiene el grupo no siempre viene de trabajar demasiado. A veces viene de haber estado ausente demasiadas veces en el mismo lugar.",
        ],
      },
      {
        titulo: "La pregunta que te toca",
        parrafos: [
          "No te voy a preguntar si estás presente. Todos decimos que sí, y además lo creemos, que es peor.",
          "La pregunta no admite esa salida porque no es de opinión, es de memoria: **¿qué recuerdas del último taller que conduciste?** No la agenda. No qué actividades hiciste. Las personas. Los nombres. Qué dijo la mujer del fondo que no hablaba, qué cara puso el que llegó tarde, qué pasó en el grupo justo después del almuerzo.",
          "Si puedes reconstruir la secuencia completa pero las caras están borrosas, eso no es mala memoria. Eso es la respuesta.",
          "Y detrás viene la que de verdad importa: **hoy, mientras estabas al frente, ¿cuántas veces supiste que estabas ahí?** No cuántas veces estuviste, cuántas veces lo supiste, con esa sensación clara de estar en un lugar y saberlo al mismo tiempo. Si el número es cero o casi cero, entonces el taller ocurrió, tú no.",
        ],
      },
      {
        titulo: "Una práctica para tu próxima sesión",
        parrafos: [
          "Prohíbete tu propio repertorio.",
          "Cada vez que estés a punto de decir una frase que ya has dicho antes, no la digas. Ni una. Ninguna de tus preguntas de siempre, ninguna de tus metáforas probadas, ninguna de tus historias que funcionan. Cuando sientas venir la frase, te callas dos segundos y buscas otra cosa, ahí mismo, delante del grupo.",
          "Esto es duro por una razón: tu repertorio es lo que te permite conducir el espacio dormido. Sin él tienes que estar. Vas a hablar peor, con menos brillo, más lento. Vas a sentirte expuesto. Ese malestar es la evidencia de que estás despierto, porque estar despierto cuesta, y por eso el oficio se lo tragó.",
          "Y agrégale esto, que es la parte pesada: durante todo el día, mantén una parte pequeña de tu atención en ti mismo. En tus pies contra el piso, en tu respiración, en el simple hecho de que eres tú el que está ahí. No en lugar de atender al grupo: al mismo tiempo. Vas a perder esa atención a los pocos minutos. Recupérala. La vas a volver a perder. Al final del día, anota cuántas veces la perdiste, sin excusas ni matices. Ese número es el primer dato real que tienes sobre tu oficio en mucho tiempo.",
        ],
      },
      {
        titulo: "Una técnica para empezar mañana",
        parrafos: [
          "**Tres anclas, tres segundos cada una.**",
          "Marca en tu diseño tres momentos fijos: el arranque, el regreso del almuerzo y el cierre. En cada uno, antes de hablar, te detienes tres segundos y te haces una sola pregunta en silencio: *¿estoy aquí?*",
          "No intentes estar presente ocho horas seguidas, eso no le funciona a nadie y solo produce culpa. Tres despertares honestos valen más que una jornada entera de presencia fingida.",
          "Súmale un detalle que multiplica el efecto: en el primer ancla, mírale la cara a tres personas del grupo y quédate con sus nombres. Al cierre, comprueba si te acuerdas. Es una prueba pequeña y no perdona.",
        ],
      },
    ],
  },
  generalista: {
    clave: "generalista",
    nombre: "El Generalista",
    etiqueta: "Tu deformación dominante: no tener centro",
    frase: "Te adaptas a todo el mundo, y por eso nadie sabe con quién trabajó.",
    resumen:
      "El lugar propio se fue borrando de tanto acomodarse. No cambia de estrategia: cambia de postura según quién esté al frente.",
    secciones: [
      {
        titulo: "En una frase, lo que te caracteriza, aunque te incomode",
        parrafos: [
          "No tener centro no es ser flexible. La flexibilidad es elegir cómo responder desde un lugar propio, y para eso hay que tener un lugar propio. La deformación aparece cuando ese lugar se fue borrando de tanto acomodarse, y lo que llamas leer el contexto es en realidad que la sala decide por ti. No es que cambies de estrategia: es que cambias de postura según quién esté al frente.",
          "Es la más invisible de las cuatro porque el mercado la premia. Te van a felicitar por ser fácil de trabajar, por no poner problema, por acomodarte a cualquier formato. Y mientras te felicitan, te vas volviendo intercambiable.",
        ],
      },
      {
        titulo: "¿Cómo se ve desde afuera?",
        parrafos: [
          "Te ven fácil de trabajar. Adaptable. Que te acomodas a cualquier grupo, a cualquier cliente, a cualquier formato.",
          "Lo que no puedes ver desde adentro es esto: **si le preguntas a tres clientes distintos cómo conduces el espacio, te van a describir tres personas distintas**, y ninguna de las tres descripciones va a coincidir con las otras. No porque no te hayan entendido, sino porque cada uno vio a alguien diferente. Un colega que te vio dos veces vio dos posturas distintas.",
          "Con el grupo pasa algo parecido. Perciben a alguien atento, que lee muy bien la sala, que ajusta rápido. Y perciben también, sin poder decirlo, que ahí no hay nadie tomando una posición. Tú crees que estás leyendo el contexto y respondiendo con inteligencia. Desde afuera se ve otra cosa: se ve a alguien cuya forma la define siempre el que tiene enfrente. No decides quién eres en ese salón. Lo decide la sala, y tú te enteras después.",
        ],
      },
      {
        titulo: "Lo que le cuesta al grupo",
        parrafos: [
          "Un grupo necesita algo firme contra qué apoyarse, sobre todo cuando la cosa se pone difícil. Contigo no hay dónde.",
          "Cuando aparece la tensión real, el momento en que un proceso se juega, el grupo busca una referencia y encuentra un espejo. Les devuelves lo que traen, calibrado y bien dicho, pero sin nada propio adentro. Entonces no se pueden empujar contra nada, y sin resistencia no hay trabajo. Los grupos no crecen frente a alguien que les da la razón con elegancia; crecen frente a alguien que sostiene algo, aunque incomode.",
          "También pagan una imprevisibilidad que tú no controlas. Tus mejores talleres son muy buenos y los peores son mediocres, y ni tú sabes de qué depende, porque depende de quién de ti apareció ese día. El grupo lo siente como inconsistencia, y la inconsistencia erosiona la confianza mucho más rápido que un error.",
        ],
      },
      {
        titulo: "Lo que te cuesta a ti",
        parrafos: [
          "No descansas nunca. Los otros perfiles se cansan al frente del grupo; tú te cansas calibrando. Llevas el día entero leyendo la sala, midiendo al cliente, ajustando el tono, y esa vigilancia no se apaga ni en los descansos. Es un trabajo invisible que nadie te paga y que no aparece en ninguna agenda.",
          "No sabes si eres bueno. Esta es la parte que casi no se habla. Como no tienes un criterio propio de qué es conducir bien un grupo, dependes por completo de la evaluación ajena. Un taller es bueno si te dijeron que sí. Eso te deja permanentemente inseguro por debajo de una superficie que se ve tranquila.",
          "Te cuesta cobrar lo que vales, y no es un problema de negociación: es que no puedes sustentar qué vendes. Cuando toca explicar por qué tú y no otro, te oyes a ti mismo diciendo generalidades, y lo notas. Por eso compites por precio, aunque no quieras.",
          "Y el costo más caro, el que se mide en años: no sabes qué te gusta de tu oficio. Nunca elegiste. Llevas una carrera entera respondiendo a lo que aparece, y si mañana pudieras diseñar el trabajo que quisieras, tendrías que confesar que no tienes ni idea de cómo sería.",
        ],
      },
      {
        titulo: "La pregunta que te toca",
        parrafos: [
          "No te voy a preguntar quién eres cuando lideras un grupo, porque tienes una respuesta preparada y probablemente es bonita.",
          "La pregunta es concreta y no se puede contestar con un discurso: **¿a qué le has dicho que no en el último año, y qué te costó decirlo?**",
          "No en abstracto. Un cliente específico, una condición específica, un momento específico en que te pidieron algo y respondiste que así no. Con nombre, fecha y consecuencia.",
          "Porque un centro no se demuestra con lo que uno declara. Se demuestra con lo que uno pierde por sostenerlo. Si repasas el año y no encuentras una sola vez en que tener una posición te haya salido caro, entonces no hay posición: hay disponibilidad.",
          "Y si aparece la explicación de que tú eres flexible por convicción, mírala bien antes de creerle. Esa frase es exactamente la que diría alguien que se acomoda a todo, y también la que diría alguien que eligió acomodarse. Desde adentro suenan igual. Lo único que las distingue es el costo.",
        ],
      },
      {
        titulo: "Una práctica para tu próxima sesión",
        parrafos: [
          "Antes de tu próximo taller, escribe una sola frase: qué no vas a hacer en ese salón, pase lo que pase, aunque el cliente lo pida.",
          'Una frase concreta y verificable. No un valor ("voy a ser auténtico"), una conducta ("no voy a acortar la conversación difícil para alcanzar a cubrir el último módulo"). Después decide qué precio estás dispuesto a pagar por sostenerla, y escríbelo también.',
          "Y en el taller, declárala en voz alta al arrancar. Delante del grupo y delante del cliente si está. Eso es lo que la vuelve una práctica y no una intención: la haces pública y quedas amarrado.",
          "Después sostenla. Va a llegar el momento en que sostenerla sea incómodo, porque siempre llega, y ahí vas a sentir el impulso de acomodarte. Va a venir con un argumento razonable sobre leer el contexto. Aguántalo.",
          "Lo que se lleva no es el taller. Es esto: por primera vez en mucho tiempo vas a saber quién estuvo realmente al frente, porque hubo una decisión que costó algo y la tomaste tú, no la sala.",
        ],
      },
      {
        titulo: "Una técnica para empezar mañana",
        parrafos: [
          "**Una sola frase de apertura, idéntica en los próximos cinco talleres.**",
          'Escribe una declaración corta de cómo trabajas y qué pueden esperar de ti. Dos o tres líneas, con una postura adentro, no una lista de acuerdos de convivencia. Algo del estilo: "en este espacio no voy a darles respuestas rápidas, y cuando algo se ponga incómodo no lo voy a suavizar".',
          "Y la dices igual en los cinco. Sin adaptarla al cliente, sin ajustarla al ánimo de la sala, sin mejorarla sobre la marcha.",
          "Parece un detalle menor y es el ejercicio más difícil de tu perfil, porque tu reflejo va a ser reformularla según quién esté al frente. Sostener la misma frase cinco veces seguidas es la versión más pequeña posible de tener un centro. Y un centro no se encuentra: se construye así, por repetición sostenida, hasta que empieza a pesar.",
        ],
      },
    ],
  },
};

export const CIERRE = {
  titulo: "Y de aquí, ¿para dónde?",
  parrafos: [
    "Si quieres saber cómo se sale de este ciclo, estoy constantemente haciendo programas de formación que empiezan donde este diagnóstico termina, para descubrir un liderazgo más auténtico, el que logra resultados originales.",
    "Escríbeme si quieres saber de los próximos programas.",
  ],
};

export const ORDEN_PERFILES: PerfilClave[] = [
  "arquitecto",
  "salvavidas",
  "tecnico",
  "generalista",
];

export const TEXTOS_FORMULARIO = {
  kicker: "Último paso",
  titulo: "Tu resultado está listo",
  bajada:
    "Déjanos tus datos para ver tu perfil completo y descargar el documento con los cuatro arquetipos.",
  etiquetaNombre: "Nombre y apellido",
  etiquetaCorreo: "Correo electrónico",
  etiquetaPais: "País",
  etiquetaTelefono: "Número de teléfono",
  etiquetaConsentimiento:
    "Autorizo a FACTOS a usar mis datos para enviarme contenido sobre interacciones y liderazgo.",
  privacidad:
    "FACTOS usa tus datos únicamente para enviarte contenido sobre interacciones y liderazgo. No los compartimos con terceros y puedes darte de baja cuando quieras.",
  boton: "Ver mi resultado",
};
