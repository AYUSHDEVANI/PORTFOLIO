type Skill = [
  name: string,
  icon: string,
  description: string,
  project?: number,
];
export const groups: { name: string; skills: Skill[] }[] = [
  {
    name: "AI & ML",
    skills: [
      [
        "LangGraph",
        "M5 6h6l4 6-4 6H5l4-6z M15 12h5 M4 6a1 1 0 1 0 2 0a1 1 0 1 0-2 0 M4 18a1 1 0 1 0 2 0a1 1 0 1 0-2 0",
        "Pauses a repair workflow for an engineer’s approval before creating a simulated work order.",
        0,
      ],
      [
        "Python",
        "M6 8V5Q6 2 9 2h5q3 0 3 3v5q0 2-3 2H9q-3 0-3 3v3H4q-2 0-2-3v-4q0-3 3-3h6 M18 16v3q0 3-3 3h-5q-3 0-3-3 M18 6h2q2 0 2 3v4q0 3-3 3h-6 M10 5h.1 M14 19h.1",
        "Runs independent research queries concurrently and collects successful results when one source fails.",
        3,
      ],
      [
        "PyTorch",
        "M13 2 6 9a8 8 0 1 0 12 0 M17 5a1 1 0 1 0 2 0a1 1 0 1 0-2 0",
        "Builds and trains neural networks using tensors and automatic differentiation.",
      ],
      [
        "LangChain",
        "M10 13a4 4 0 0 0 6 0l4-4a4 4 0 0 0-6-6l-2 2 M14 11a4 4 0 0 0-6 0l-4 4a4 4 0 0 0 6 6l2-2",
        "Wraps policy retrieval as a tool the support agent can call during a conversation.",
        2,
      ],
      [
        "OpenCLIP",
        "M3 5h18v14H3z M3 16l5-5 4 4 3-3 6 6 M14 8a1 1 0 1 0 2 0a1 1 0 1 0-2 0",
        "Encodes images and text in a shared space so a fault photo can guide a manual search.",
        0,
      ],
      [
        "Hugging Face",
        "M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0 M8 10h.5 M15.5 10h.5 M8 14q4 5 8 0",
        "Generates embeddings for customer questions and document passages before semantic search.",
        2,
      ],
    ],
  },
  {
    name: "Search & data",
    skills: [
      [
        "RAG",
        "M4 3h11v7 M4 3v17h7 M7 7h5 M7 11h3 M12 15a4 4 0 1 0 8 0 4 4 0 1 0-8 0 M19 18l3 3",
        "Brings relevant policy excerpts into the prompt using retrieval-augmented generation.",
        2,
      ],
      [
        "FAISS",
        "M4 6h9m4 0h3 M4 12h3m4 0h9 M4 18h12m4 0h1 M15 4v4 M9 10v4 M18 16v4",
        "Indexes dense vectors to find nearby documents efficiently in a local similarity search.",
      ],
      [
        "Qdrant",
        "M12 2 3 7v10l9 5 9-5V7z M12 7l-5 3v5l5 3 5-3v-5z M13 13l7 7",
        "Stores searchable representations of maintenance documents for the fault analysis workflow.",
        0,
      ],
      [
        "Pinecone",
        "M12 2 5 9l7 5 7-5z M5 13l7 5 7-5 M5 17l7 5 7-5",
        "Searches indexed policy passages so the support agent can retrieve source material.",
        2,
      ],
      [
        "PostgreSQL",
        "M3 6a9 3 0 1 0 18 0 9 3 0 1 0-18 0 M3 6v12a9 3 0 0 0 18 0V6 M3 12a9 3 0 0 0 18 0",
        "Models structured records with relationships, constraints and transactional updates.",
      ],
      [
        "MongoDB",
        "M12 2C1 12 8 19 12 20c4-1 11-8 0-18Z M12 8v14",
        "Stores nested document data when individual records need different sets of fields.",
      ],
    ],
  },
  {
    name: "Apps & infra",
    skills: [
      [
        "FastAPI",
        "M14 2 4 14h7l-1 8 10-12h-7z",
        "Exposes a structured drug profile and an AI-generated research report through separate endpoints.",
        3,
      ],
      [
        "Flask",
        "M9 3h6 M10 3v7L4 19q-1 2 2 2h12q3 0 2-2l-6-9V3 M8 15h8",
        "Connects small Python services to HTTP routes for lightweight prototypes.",
      ],
      [
        "React",
        "M2 12a10 4 0 1 0 20 0 10 4 0 1 0-20 0 M7 3.34a10 4 60 1 0 10 17.32 10 4 60 1 0-10-17.32 M17 3.34a10 4 120 1 0-10 17.32 10 4 120 1 0 10-17.32 M12 12h.1",
        "Connects the recording upload screen with the meeting recap and action items dashboard.",
        1,
      ],
      [
        "Next.js",
        "M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0 M8 16V8l10 11 M16 8v5",
        "Renders this portfolio’s content and keeps the interactive gallery and scroll animation in client components.",
      ],
      [
        "Docker",
        "M3 13h14l4-4 1 4q-3 8-11 8t-8-8Z M5 13V9h12v4 M9 13V5h4v8",
        "Packages the support backend and its dependencies into a reproducible deployment image.",
        2,
      ],
      [
        "Git",
        "M6 5v14 M6 15q12 0 12-8 M4 4a2 2 0 1 0 4 0 2 2 0 1 0-4 0 M16 5a2 2 0 1 0 4 0 2 2 0 1 0-4 0 M4 20a2 2 0 1 0 4 0 2 2 0 1 0-4 0",
        "Tracks changes across branches so experiments can be reviewed and merged independently.",
      ],
    ],
  },
];
