import type { Project } from "@/types";

export const PROJECTS: Project[] = [
  {
    id: "industrifix-ai",
    slug: "industrifix-ai",
    title: "IndustriFix AI",
    subtitle: "Multi-Modal Industrial Maintenance Assistant",
    category: "VISION-LANGUAGE RAG",
    description:
      "Multi-modal Vision-Language RAG system combining image fault diagnosis (OpenCLIP ViT-B-32) and PDF manual retrieval via hybrid Reciprocal Rank Fusion (RRF) search over Qdrant. Features LangGraph agentic pipeline with Human-in-the-Loop breakpoints.",
    stat: "0.4s INFERENCE",
    techStack: ["Python", "FastAPI", "React", "OpenCLIP", "Qdrant", "LangGraph", "Docker"],
    variant: "hero",
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80",
    github: "https://github.com/AYUSHDEVANI",
  },
  {
    id: "sentinel-support",
    slug: "sentinel-support",
    title: "AI Customer Support Chatbot",
    subtitle: "CASE 02 / RAG AGENT",
    category: "ENTERPRISE RAG",
    description:
      "RAG-based customer support chatbot using LangGraph workflows, FAISS vector search, and Hugging Face embeddings. Implemented intelligent query routing, JWT authentication, RBAC, and rate limiting with an admin knowledge base dashboard.",
    techStack: ["Python", "LangChain", "LangGraph", "FastAPI", "React", "FAISS"],
    variant: "split",
    github: "https://github.com/AYUSHDEVANI",
  },
  {
    id: "clarity-notes",
    slug: "clarity-notes",
    title: "Clarity Notes",
    subtitle: "AI Meeting Assistant",
    category: "AI PRODUCTIVITY",
    description:
      "AI meeting assistant automating transcription, summarization, action-item extraction, and Slack notifications using modular LangGraph workflows with validation and refinement steps. Real-time features with Socket.io.",
    techStack: ["Python", "LangChain", "LangGraph", "React", "FastAPI", "Socket.io"],
    variant: "dark-full",
    github: "https://github.com/AYUSHDEVANI",
  },
  {
    id: "labbot-v4",
    slug: "labbot-v4",
    title: "LabBot",
    subtitle: "Voice-Enabled RAG Assistant",
    category: "VOICE AI",
    description:
      "Voice-enabled RAG assistant for querying technical manuals using speech and text interactions. Integrated STT/TTS capabilities with React interface and cloud-native FastAPI + Supabase backend.",
    techStack: ["FastAPI", "React", "Pinecone", "Supabase", "Groq API"],
    variant: "editorial",
    github: "https://github.com/AYUSHDEVANI",
  },
  {
    id: "pikrs-financial",
    slug: "pikrs-financial",
    title: "PIKRS",
    subtitle: "Pharmaceutical Intelligence System",
    category: "MCP PLATFORM",
    description:
      "Pharmaceutical intelligence platform aggregating data from healthcare APIs via async processing and parallel execution. Built structured output pipelines with Pydantic schemas and integrated with AI assistants through Model Context Protocol (MCP).",
    techStack: ["MCP Protocol", "Python", "FastAPI", "Pydantic", "AsyncIO"],
    variant: "editorial",
    github: "https://github.com/AYUSHDEVANI",
  },
];
