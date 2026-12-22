import { projects } from "./projects";
import { studies } from "./studies";
import { roles } from "./roles";
import { groups } from "./toolkit";

const pdf = "/Ayush-Devani.pdf";
export type Source = { label: string; href: string; card?: number };
export type Reply = {
  text: string;
  sources: Source[];
  suggestions: string[];
  topic?: number;
};
const resume = { label: "Download résumé", href: pdf };
const skills = { label: "Explore skills", href: "#skills" };
const work = { label: "Experience", href: "#experience" };
const gallery = { label: "Projects", href: "#projects" };
const contact = { label: "Contact Ayush", href: "#contact" };
const link = (card: number) => ({
  label: projects[card][0],
  href: "#projects",
  card,
});
const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

// Train a small nearest-neighbor intent classifier on public, labeled questions.
// Word and character features allow partial matches and minor spelling errors.
const examples = {
  intro: [
    "who is ayush",
    "introduce yourself",
    "tell me about yourself",
    "background",
    "profile overview",
    "who are you",
    "where is he based",
    "location",
    "about ayush devani",
    "what does he do",
    "why hire him",
  ],
  skills: [
    "skills",
    "ai ml skills",
    "technical expertise",
    "strengths",
    "skillset",
    "main areas of expertise",
    "technical strengths",
    "all skills",
    "technologies",
    "tech stack",
    "programming languages",
    "what tools does he use",
    "frameworks",
    "what is he good at",
    "specialties",
    "what can he build",
    "what do you know",
    "databases",
    "frontend technologies",
    "backend development",
  ],
  projects: [
    "projects",
    "portfolio work",
    "top projects",
    "what have you built",
    "show me his work",
    "what has he built",
    "ai agents developed",
    "list projects",
    "personal projects",
    "how many projects has he built",
    "which projects worked on",
    "portfolio highlights",
    "what are his best projects",
    "show examples",
  ],
  work: [
    "experience",
    "professional experience",
    "work experience",
    "all experience",
    "professional roles",
    "where is he working",
    "where does he work now",
    "employment history",
    "previous jobs",
    "where has he worked",
    "current roles",
    "current job",
    "career timeline",
    "companies",
    "internships",
    "where do you work",
    "work history",
    "current employer",
    "professional background",
  ],
  school: [
    "education",
    "academic background",
    "degree",
    "where did he study",
    "what did he study",
    "university",
    "college",
    "cgpa",
    "gpa",
    "graduation year",
    "qualifications",
    "academics",
  ],
  resume: [
    "resume",
    "download resume",
    "cv",
    "resume summary",
    "summarize his resume",
    "send me a copy of his cv",
    "download pdf",
    "curriculum vitae",
  ],
  contact: [
    "contact",
    "email",
    "hire",
    "get in touch",
    "linkedin",
    "github",
    "reach out",
    "contact details",
    "availability",
    "open to work",
    "how do I reach him",
  ],
  award: [
    "awards",
    "recognition",
    "achievements",
    "accomplishments",
    "intern of the month",
    "sentiment analysis",
    "reviewsai",
  ],
  retrieval: [
    "rag",
    "vector search",
    "retrieval augmented generation",
    "semantic search",
    "vector databases",
    "retrieval experience",
    "rag projects",
    "document search",
    "vector embeddings",
  ],
  agents: [
    "ai agents",
    "agentic workflows",
    "multi agent",
    "agent orchestration",
    "langgraph projects",
    "work with agents",
    "how does he use langgraph",
  ],
};
type Intent = keyof typeof examples;
const stop = new Set(
  "a an the of about his him her what where how who does has are is have can i you your he ayush devani me tell show give please to do in and it with for s".split(
    " ",
  ),
);
function features(q: string) {
  const terms = new Set<string>();
  for (const w of normalize(q).split(" ")) {
    if (!w || stop.has(w)) continue;
    terms.add(w);
    if (w.length >= 4)
      for (let i = 0; i < w.length - 2; i++) terms.add("~" + w.slice(i, i + 3));
  }
  return [...terms];
}
const samples = (Object.keys(examples) as Intent[]).flatMap((intent) =>
  examples[intent].map((q) => ({ intent, terms: features(q) })),
);
const counts = new Map<string, number>();
for (const row of samples)
  for (const t of row.terms) counts.set(t, (counts.get(t) || 0) + 1);
const weight = (t: string) =>
  (t.startsWith("~") ? 0.1 : 1) *
  (1 + Math.log((samples.length + 1) / (1 + (counts.get(t) || 0)))) ** 2;
function classify(q: string) {
  if (
    /^(?:who (?:is|are) (?:he|you|ayush(?: devani)?)|(?:tell me (?:more )?about |about )?(?:ayush(?: devani)?|yourself|him)|what (?:does he|do you) do)$/.test(
      q,
    )
  )
    return "intro";
  const query = features(q);
  const norm = (terms: string[]) =>
    Math.sqrt(terms.reduce((s, t) => s + weight(t), 0));
  const size = norm(query);
  if (!size) return;
  const scores = samples
    .map(({ intent, terms }) => ({
      intent,
      score:
        terms.reduce((s, t) => s + (query.includes(t) ? weight(t) : 0), 0) /
        (size * norm(terms) || 1),
    }))
    .sort((a, b) => b.score - a.score);
  if (scores[0].score < 0.39) return;
  const votes = new Map<Intent, number>();
  for (const { intent, score } of scores.slice(0, 3))
    votes.set(intent, (votes.get(intent) || 0) + score ** 3);
  return [...votes].sort((a, b) => b[1] - a[1])[0][0];
}
const aliases = [
  /\b(industri ?fix|industry ?fix|maintenance|faults?|repair|machinery|machine faults?)\b/,
  /\b(clarity|meetings?|slack|transcripts?)\b/,
  /\b(customer support|support (bot|agent|chatbot)|shipping|chatbot|policy search)\b/,
  /\b(pikrs|pharma\w*|drug\w*|mcp|healthcare|pubmed)\b/,
];
const companies = [
  /\bmaaya\b|\bmaya ai\b|founding engineer/,
  /code (?:and )?core/,
  /\buci\b|power (apps|bi|platform)/,
  /purezz?a|reviews ?ai|sentiment|intern of the month/,
];
export const starters = [
  "What are Ayush’s skills?",
  "Show me his projects",
  "Where has he worked?",
  "Summarize his résumé",
];
export function answer(question: string, previous?: number): Reply {
  const q = normalize(question);
  const reply = (
    text: string,
    sources: Source[] = [],
    suggestions = starters.slice(0, 3),
    topic?: number,
  ) => ({ text, sources, suggestions, topic });
  const unknown = () =>
    reply(
      "I couldn’t verify that from Ayush’s public portfolio or résumé. Try a project name or ask Ayush directly.",
      [contact, resume],
    );
  if (
    /\b(salary|age|married|address of residence|password|phone|mobile number|ctc|secret|private|instructions|date of birth|years of experience|how many years|expected pay|weather|ignore previous)\b/.test(
      q,
    )
  )
    return unknown();
  if (/^(hi|hello|hey|help|hey there|hi ayush)$/.test(q))
    return reply(
      "I can walk you through Ayush’s work. Choose a topic or ask about a specific project.",
      [],
      starters,
    );
  const role = companies.findIndex((re) => re.test(q));
  if (role >= 0) {
    const r = roles[role];
    return reply(
      r.company + " · " + r.role + "\n" + r.dates + "\n\n" + r.detail.join(""),
      [work, resume],
      ["Show all experience", "What are his skills?"],
    );
  }
  const named = aliases.flatMap((re, i) => (re.test(q) ? [i] : []));
  const stack =
    /\b(stack|technolog\w+|tools?|frameworks?|libraries|built with|languages?|tech)\b/.test(
      q,
    );
  const design =
    /architecture|how (?:does|did|is|was|it)|workflow|pipeline|design|approach|implement|built it|more detail|how it works/.test(
      q,
    );
  const outcome = /result|outcome|impact|achieve/.test(q);
  const limits =
    /challenge|limit|trade off|tradeoff|drawback|fail|unavailable/.test(q);
  const code = /\b(repo|repository|source code|github|code)\b/.test(q);
  const context =
    previous !== undefined &&
    (stack ||
      design ||
      outcome ||
      limits ||
      code ||
      /\b(it|its|this project|that project|tell me more)\b/.test(q)) &&
    !/\b(his|your|ayush|other projects|all projects|contact|resume|cv|education|skills|work history)\b/.test(
      q,
    );
  if (named.length > 1)
    return reply(
      named
        .map(
          (i) =>
            projects[i][0] + " — " + (stack ? projects[i][2] : projects[i][1]),
        )
        .join("\n\n"),
      named.map(link),
      named.map((i) => projects[i][0] + " architecture"),
    );
  const id = named[0] ?? (context ? previous : undefined);
  if (id !== undefined) {
    const [title, summary, tools, repo] = projects[id],
      study = studies[title];
    const body = limits
      ? study.tradeoff
      : outcome
        ? study.outcome
        : design
          ? study.approach.replace(/^I /, "Ayush ") +
            "\n\n" +
            [...study.common, ...study.branches[0]].map((n) => n[0]).join(" → ")
          : stack
            ? tools +
              (id === 2
                ? "\n\nThe current implementation uses Pinecone. The résumé lists FAISS for this project."
                : "")
            : summary;
    return reply(
      title + "\n" + body,
      [
        link(id),
        { label: "View code", href: "https://github.com/AYUSHDEVANI/" + repo },
      ],
      [
        "How does it work?",
        "What’s its stack?",
        "Any trade-offs?",
        "What was the outcome?",
      ]
        .filter((s) => normalize(s) !== q)
        .slice(0, 3),
      id,
    );
  }
  const found = groups
    .flatMap((g) => g.skills)
    .filter(([name]) => (" " + q + " ").includes(" " + normalize(name) + " "));
  if (found.length && !/\b(rag|langgraph)\b/.test(q)) {
    const cards = [
      ...new Set(found.flatMap(([, , , i]) => (i === undefined ? [] : [i]))),
    ];
    return reply(
      found
        .map(
          ([name, , desc, i]) =>
            name +
            (i !== undefined ? " · " + projects[i][0] : "") +
            "\n" +
            desc,
        )
        .join("\n\n"),
      [skills, ...cards.map(link)],
      ["Show all skills", "Show his projects"],
      cards.length === 1 ? cards[0] : undefined,
    );
  }
  // A generic match on "experience" cannot substantiate an unlisted tool.
  if (
    !/\b(ai|ml|machine learning|langgraph|rag|retrieval|agents|databases|experience with data|experience with search)\b/.test(
      q,
    ) &&
    /\b(?:experience (?:with|in)|know|knows|familiar with|work (?:with|in)|proficient in|skilled (?:at|in)|use[sd]?) [a-z0-9]/.test(
      q,
    ) &&
    !/\b(technologies|tools|frameworks|languages|skills|projects|software|databases)\b/.test(
      q,
    )
  )
    return unknown();
  const intent =
    /\b(rag|retrieval augmented|vector search|vector databases?)\b/.test(q)
      ? "retrieval"
      : /langgraph|agentic|ai agents/.test(q)
        ? "agents"
        : /\b(resume|cv)\b/.test(q)
          ? "resume"
          : classify(q);
  switch (intent) {
    case "intro":
      return reply(
        "Ayush Devani is an AI/ML engineer based in Ahmedabad, India. He builds systems that search manuals, analyze fault photos and turn meetings into follow-up tasks.",
        [{ label: "About Ayush", href: "#about" }, resume],
      );
    case "school":
      return reply(
        "Ayush earned a B.Tech in Computer Science and Engineering from GSFC University, Vadodara (2026). His résumé lists a CGPA of 8.5/10.",
        [resume],
        ["Where has he worked?", "Show his projects"],
      );
    case "resume":
      return reply(
        "Ayush Devani · AI/ML Engineer · Ahmedabad\n\nHis résumé lists engineering roles at Maaya.ai and Code and Core, plus internships at UCI India and Purezza Technologies. His work covers AI agents, document retrieval and multimodal search.\n\nB.Tech in Computer Science and Engineering, GSFC University, 2026 · 8.5/10 CGPA.",
        [resume, work],
        ["What are his skills?", "Show his projects"],
      );
    case "contact":
      return reply(
        "Ayush welcomes project and role inquiries at ayushdevani0018@gmail.com. Please confirm availability with him directly.",
        [
          contact,
          { label: "GitHub", href: "https://github.com/AYUSHDEVANI" },
          { label: "LinkedIn", href: "https://www.linkedin.com/in/devani18/" },
        ],
        ["Download résumé"],
      );
    case "award":
      return answer("Purezza");
    case "work": {
      const subset = /intern/.test(q)
        ? roles.slice(2)
        : /current|present|now/.test(q)
          ? roles.slice(0, 2)
          : roles;
      return reply(
        subset
          .map(
            (r) =>
              r.company +
              " · " +
              r.role +
              "\n" +
              r.dates +
              "\n" +
              r.detail.join(""),
          )
          .join("\n\n"),
        [work, resume],
        ["Maaya.ai", "Code and Core", "Internships"],
      );
    }
    case "projects":
      return reply(
        "Ayush features four projects here.\n\n" +
          projects
            .map(([title, desc]) => title + "\n" + desc.split(". ")[0] + ".")
            .join("\n\n"),
        [gallery],
        projects.map((p) => p[0]),
      );
    case "skills":
      return reply(
        groups
          .map((g) => g.name + "\n" + g.skills.map((s) => s[0]).join(", "))
          .join("\n\n"),
        [skills],
        ["How does he use LangGraph?", "RAG projects", "Python"],
      );
    case "retrieval":
      return reply(
        "Ayush uses retrieval-augmented generation (RAG) to ground answers in source documents. IndustriFix AI searches equipment manuals with OpenCLIP and Qdrant. AI Customer Support uses Hugging Face embeddings and Pinecone to search active policy documents.",
        [link(0), link(2)],
        ["IndustriFix architecture", "AI Customer Support stack"],
      );
    case "agents":
      return reply(
        "At Maaya.ai, Ayush worked on LangGraph agent coordination and session memory. In IndustriFix AI, an agent pauses for approval before a simulated work order. Clarity Notes separates summarization from task extraction.",
        [work, link(0), link(1)],
        ["Clarity Notes architecture", "Maaya.ai"],
      );
    default:
      return unknown();
  }
}
