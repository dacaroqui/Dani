export type OpcionId = "a" | "b" | "c" | "d";

export type Pregunta = {
  n: number;
  parte: "grammar" | "reading1" | "reading2";
  prompt: string;
  options: { id: OpcionId; text: string }[];
};

export const TITULO = "English Readiness Test: Interview Potential (B1/B2)";

export const INSTRUCCIONES =
  "This test shows whether you are ready to prepare for a job interview in English. It takes about 40 minutes. Do not use dictionaries, translators or AI tools. For multiple-choice questions, choose ONE answer (a, b, c or d).";

export const GRAMMAR_AYUDA = "Choose the option that correctly completes each sentence.";

export const LECTURA_1_TITULO = "The Four-Day Week Experiment";
export const LECTURA_1_AYUDA = "Read the text and answer questions 19-23.";
export const LECTURA_1 = [
  "Last year, Nova Logistics, a mid-sized company in Bogotá with 240 employees, decided to test a four-day working week. For six months, employees worked 32 hours instead of 40, with no reduction in salary. The management team was nervous at first. Several directors believed that customers would complain about slower responses and that the company would lose money.",
  "The results surprised almost everyone. Productivity, measured by the number of deliveries completed per employee, rose by 8%. Sick days fell by nearly a third, and only two people resigned during the trial, compared with eleven in the same period the year before. However, not every department benefited equally. The customer service team struggled to cover the phone lines on Fridays and had to create a rotating schedule, which some employees found stressful.",
  'Today, the company has kept the four-day week for most teams, while customer service works a flexible model instead. According to the HR director, the biggest lesson was not about hours. "People don\'t need more time in the office," she said. "They need fewer meetings and clearer priorities."',
];

export const LECTURA_2_TITULO = "Can a Machine Choose the Right Candidate?";
export const LECTURA_2_AYUDA = "Read the text and answer questions 24-28.";
export const LECTURA_2 = [
  "More and more companies are using artificial intelligence to screen job applications. Software can read hundreds of CVs in minutes, rank candidates and even analyse video interviews. For recruiters with limited time, the advantages are obvious: the process becomes faster, cheaper and, in theory, less influenced by personal preferences.",
  'Critics, however, argue that these tools are only as fair as the data used to train them. If a company has historically hired people from the same universities or backgrounds, the system may learn to prefer those profiles and quietly reject talented candidates who look different on paper. In 2018, a large technology company abandoned its recruiting tool after discovering that it penalised CVs that included the word "women\'s".',
  "Experts suggest a balanced approach. AI can handle the first, repetitive stage of screening, but final decisions should remain in human hands. Candidates, meanwhile, are advised to adapt their CVs to each position, using clear language and the key words found in the job description, because the first reader of their application may not be a person at all.",
];

const q = (
  n: number,
  parte: Pregunta["parte"],
  prompt: string,
  a: string,
  b: string,
  c: string,
  d: string,
): Pregunta => ({
  n,
  parte,
  prompt,
  options: [
    { id: "a", text: a },
    { id: "b", text: b },
    { id: "c", text: c },
    { id: "d", text: d },
  ],
});

export const PREGUNTAS: Pregunta[] = [
  q(
    1,
    "grammar",
    "I ______ in this company since 2019.",
    "work",
    "am working",
    "have worked",
    "worked",
  ),
  q(
    2,
    "grammar",
    "If I ______ more time, I would take an online course.",
    "have",
    "had",
    "will have",
    "would have",
  ),
  q(
    3,
    "grammar",
    "The sales report ______ by the finance team every Monday.",
    "prepares",
    "is prepared",
    "is preparing",
    "has prepare",
  ),
  q(
    4,
    "grammar",
    "The recruiter asked me where ______.",
    "did I work",
    "do I work",
    "I worked",
    "I am work",
  ),
  q(
    5,
    "grammar",
    "We are looking forward to ______ with your team.",
    "work",
    "working",
    "worked",
    "be working",
  ),
  q(
    6,
    "grammar",
    "This is the manager ______ hired me last year.",
    "which",
    "whose",
    "who",
    "whom he",
  ),
  q(
    7,
    "grammar",
    "You ______ wear a suit to the interview, but it is a good idea.",
    "mustn't",
    "don't have to",
    "can't",
    "shouldn't to",
  ),
  q(
    8,
    "grammar",
    "By the time I arrived, the meeting ______.",
    "already started",
    "has already started",
    "had already started",
    "was already start",
  ),
  q(
    9,
    "grammar",
    "Our sales were ______ than we expected this quarter.",
    "more high",
    "higher",
    "the highest",
    "highest",
  ),
  q(
    10,
    "grammar",
    "I am not used to ______ presentations in English.",
    "give",
    "giving",
    "gave",
    "be giving",
  ),
  q(
    11,
    "grammar",
    "______ the budget cuts, the project was completed on time.",
    "Although",
    "Despite",
    "However",
    "Even though",
  ),
  q(
    12,
    "grammar",
    "If we had launched the product earlier, we ______ more market share.",
    "would gain",
    "will have gained",
    "would have gained",
    "had gained",
  ),
  q(
    13,
    "grammar",
    "Since it was introduced last year, the new policy is believed ______ productivity by 15%.",
    "to increase",
    "increasing",
    "to have increased",
    "that it increased",
  ),
  q(
    14,
    "grammar",
    "Not only ______ the deadline, but they also went over budget.",
    "they missed",
    "did they miss",
    "they did miss",
    "missed they",
  ),
  q(
    15,
    "grammar",
    "I'd rather you ______ the client before sending the proposal.",
    "call",
    "called",
    "will call",
    "to call",
  ),
  q(
    16,
    "grammar",
    "The candidate ______ have prepared well; she answered every question with confidence.",
    "must",
    "can't",
    "should",
    "would",
  ),
  q(
    17,
    "grammar",
    "______ we receive the signed contract, we will start the project.",
    "Unless",
    "As soon as",
    "In case",
    "Despite",
  ),
  q(
    18,
    "grammar",
    "It's high time the company ______ its hiring process.",
    "updates",
    "updated",
    "has updated",
    "will update",
  ),
  q(
    19,
    "reading1",
    "What were the directors worried about before the trial?",
    "Employees would resign",
    "Customers would be unhappy and the company would lose money",
    "Salaries would have to be reduced",
    "There would be too many deliveries",
  ),
  q(
    20,
    "reading1",
    "Which statement is TRUE according to the text?",
    "Employees earned less during the trial",
    "Fewer people resigned than in the previous year",
    "Sick days increased by a third",
    "All departments benefited equally",
  ),
  q(
    21,
    "reading1",
    'In paragraph 2, the word "struggled" is closest in meaning to:',
    "refused",
    "had difficulty",
    "succeeded",
    "decided",
  ),
  q(
    22,
    "reading1",
    "What can we infer about the company's current policy?",
    "It cancelled the experiment",
    "It uses exactly the same model for every team",
    "It adapted the model to the needs of each team",
    "It plans to return to 40 hours",
  ),
  q(
    23,
    "reading1",
    "According to the HR director, what do employees need most?",
    "More hours in the office",
    "Fewer meetings and clearer priorities",
    "Higher salaries",
    "Rotating schedules",
  ),
  q(
    24,
    "reading2",
    "What is the main purpose of the text?",
    "To explain how to build AI software",
    "To present the advantages and risks of using AI in recruitment",
    "To criticise recruiters for being lazy",
    "To advertise a technology company",
  ),
  q(
    25,
    "reading2",
    "According to critics, why can AI hiring tools be unfair?",
    "They are too expensive for small companies",
    "They read CVs too quickly",
    "They can repeat the biases in a company's past hiring data",
    "They only work with video interviews",
  ),
  q(
    26,
    "reading2",
    "What happened in 2018?",
    "A company improved its tool to hire more women",
    "A company stopped using a tool that discriminated against women",
    'A company banned the word "women\'s" from CVs',
    "A company started using AI for final decisions",
  ),
  q(
    27,
    "reading2",
    'In paragraph 2, "quietly reject" suggests that the rejection happens:',
    "loudly and publicly",
    "without anyone noticing",
    "in a polite way",
    "only for a short time",
  ),
  q(
    28,
    "reading2",
    "What does the text recommend to candidates?",
    "Avoid using key words",
    "Send the same CV to every company",
    "Adapt their CV using key words from the job description",
    "Ask for a human recruiter before applying",
  ),
];

export const OPINION =
  "Should companies be allowed to monitor what employees do on their computers while they work from home?";

export const OPINION_AYUDA =
  "State your position clearly and give at least one reason. Answer in English with a voice note (maximum 90 seconds).";
