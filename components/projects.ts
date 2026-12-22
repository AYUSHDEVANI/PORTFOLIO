export const projects = [
  [
    "IndustriFix AI",
    "A maintenance engineer can submit a fault photo and a question together. The assistant searches equipment manuals, suggests next steps and pauses for an engineer’s approval.",
    "OpenCLIP · Qdrant · LangGraph · FastAPI",
    "IndusrtyFix-AI",
  ],
  [
    "Clarity Notes",
    "A meeting assistant that turns transcripts into summaries and action items. A separate pass extracts tasks from the recap and transcript before an optional Slack update.",
    "LangGraph · React · FastAPI · Socket.io",
    "clarity-notes",
  ],
  [
    "AI Customer Support",
    "A support chatbot that routes questions to the right knowledge base. An admin dashboard lets teams update answers without redeploying the app.",
    "Pinecone · Hugging Face · LangGraph · React",
    "ai-customer-support-chatbot",
  ],
  [
    "PIKRS",
    "A pharmaceutical research tool that queries several healthcare APIs in parallel. It returns a consistent report that AI assistants can access through MCP.",
    "Python · FastAPI · Pydantic · MCP",
    "Pharmaceutical-Intelligence-Knowledge-Report-System",
  ],
] as const;
