import type { SkillCluster } from "@/types";

export const SKILL_CLUSTERS: SkillCluster[] = [
  {
    id: "ai-neural",
    title: "AI & GenAI Architecture",
    badge: "PRIMARY FOCUS",
    variant: "main",
    skills: [
      { id: "langgraph", name: "LangGraph", category: "AI", description: "Agentic Workflows" },
      { id: "langchain", name: "LangChain", category: "AI", description: "Orchestration" },
      { id: "qdrant", name: "Qdrant / FAISS", category: "AI", description: "Vector DBs" },
      { id: "openclip", name: "OpenCLIP / HuggingFace", category: "AI", description: "Multi-Modal AI" },
    ],
  },
  {
    id: "powerplatform",
    title: "Microsoft Power Platform",
    variant: "dark",
    icon: "hub",
    description: "Model-Driven Power Apps, Dataverse, Power Automate, Power BI & Enterprise Security Roles.",
    skills: [],
  },
  {
    id: "systems",
    title: "Backend & Systems API",
    variant: "emerald",
    icon: "code_blocks",
    description: "High-performance Python (FastAPI, Flask) & Node.js microservices with JWT Auth & RBAC.",
    skills: [],
  },
];

export const SKILL_ROWS = [
  {
    id: "frontend",
    label: "FRONTEND",
    text: "React, Next.js 15, TypeScript, Tailwind CSS v4, Framer Motion, HTML5/CSS3.",
  },
  {
    id: "backend",
    label: "BACKEND & AI",
    text: "Python, FastAPI, Flask, Node.js, LangChain, LangGraph, PyTorch, TensorFlow, n8n.",
  },
  {
    id: "data-cloud",
    label: "DATA & CLOUD",
    text: "Qdrant, Pinecone, FAISS, PostgreSQL, MongoDB, Dataverse, Docker, Git, Groq & Gemini APIs.",
  },
];
