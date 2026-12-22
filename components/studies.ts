import { projects } from "./projects";

type Node = [name: string, technology: string, detail: string, example: string];
type Study = {
  field: string;
  question: string;
  challenge: string;
  approach: string;
  outcome: string;
  tradeoff: string;
  routes: [string, string];
  common: Node[];
  branches: [Node[], Node[]];
};

// Examples illustrate the code paths. They are not live service responses.
export const studies: { [K in (typeof projects)[number][0]]: Study } = {
  "IndustriFix AI": {
    field: "Industrial maintenance",
    question: "When should an AI assistant stop and ask an engineer?",
    challenge:
      "A photo can show where a fault appeared. The manual describes the machine, and the technician supplies context that neither source captures alone. A plausible answer becomes a liability if it turns into an unchecked work order.",
    approach:
      "I paired a photo and a written question in one request, then used LangGraph to separate evidence retrieval, analysis and approval. The workflow can stop before it reaches the ticketing step.",
    outcome:
      "The engineer can review a proposed repair, the safety analysis and an estimated cost impact together. The demo creates a simulated ERP ticket only after approval.",
    tradeoff:
      "An empty retrieval result or a failed analysis triggers escalation. A successful search still leaves the engineer responsible for evaluating the evidence. The in-memory checkpoint also limits recovery after a restart.",
    routes: ["Manual found", "No match"],
    common: [
      [
        "Fault report",
        "FastAPI",
        "The technician attaches a photo and describes the symptom. Keeping both inputs together preserves the distinction between what the camera sees and what the operator reports.",
        "A motor photo and a note about vibration during startup.",
      ],
      [
        "Manual search",
        "OpenCLIP / Qdrant",
        "The retrieval step looks for relevant manual content using the visual and text inputs. The graph checks whether any documents came back before it generates a plan.",
        "Search the indexed equipment manuals for the reported symptom.",
      ],
    ],
    branches: [
      [
        [
          "Draft analysis",
          "LangGraph",
          "The generation step uses retrieved material to propose a failure type and repair plan. A failed analysis exits to review before the safety and cost steps.",
          "A draft links the reported symptom to the retrieved material.",
        ],
        [
          "Engineer review",
          "Checkpoint",
          "The workflow adds a safety assessment and cost estimate, then pauses before the ERP node. The thread ID identifies which request to resume.",
          "The report is ready. The work order is still pending.",
        ],
        [
          "Work order",
          "ERP simulation",
          "Approval resumes the stored workflow. The ERP node simulates the external ticket request so the integration can be demonstrated without issuing a real order.",
          "An approved request produces a sample ticket.",
        ],
      ],
      [
        [
          "Escalation",
          "LangGraph",
          "With no supporting documents, the graph ends on its escalation branch. It skips plan generation and the ERP step entirely.",
          "No relevant manual found. The case needs human review.",
        ],
      ],
    ],
  },
  "Clarity Notes": {
    field: "Meeting intelligence",
    question: "How do you keep commitments from getting lost in a summary?",
    challenge:
      "A meeting recap can describe a decision accurately and still omit who agreed to do the work. The owner or deadline often appears in a separate part of the conversation.",
    approach:
      "I split summarization and task extraction into separate steps. The task extractor reads both the transcript and the recap, so a detail omitted in the first pass is still available in the second.",
    outcome:
      "A single meeting produces a recap and a separate list of follow-ups. Teams can keep those results in the app and optionally send them to a Slack channel.",
    tradeoff:
      "The second pass costs another model call and depends on transcript quality. Slack also limits message length, so the saved record matters when the notification is shortened.",
    routes: ["Share in Slack", "Save only"],
    common: [
      [
        "Recording",
        "React / FastAPI",
        "The upload screen collects the recording and the delivery preference. That preference travels with the meeting through the workflow.",
        "A team uploads its weekly product review.",
      ],
      [
        "Transcription",
        "Whisper",
        "The transcription step turns speech into text. The original wording remains available to the later task extractor.",
        "“I’ll send the revised mockups on Friday,” says Mira.",
      ],
      [
        "Meeting recap",
        "LangGraph",
        "The workflow prepares prompts for the meeting and summarizes the discussion. This step captures decisions before task extraction starts.",
        "The team chose the revised onboarding design.",
      ],
      [
        "Action items",
        "Transcript + recap",
        "A separate pass considers both inputs to identify commitments. This lets it recover a name or date that the shorter recap left out.",
        "Mira to send revised mockups on Friday.",
      ],
    ],
    branches: [
      [
        [
          "Team update",
          "Slack / Storage",
          "With notifications enabled and a channel selected, the workflow formats the meeting output for Slack, limits message length and continues to the save step.",
          "The project channel gets the follow-up and the meeting is saved.",
        ],
      ],
      [
        [
          "Meeting record",
          "Storage",
          "With sharing disabled the notification step skips the external message. The workflow continues to save the meeting output.",
          "The recap and action list stay in the app.",
        ],
      ],
    ],
  },
  "AI Customer Support": {
    field: "Conversational search",
    question:
      "How can a support team change answers without shipping new code?",
    challenge:
      "Shipping rules and return windows change more often than the application. An obsolete policy can still look relevant to a search engine if it remains in the knowledge base.",
    approach:
      "I built an admin workflow for uploading and activating policy documents. The chat agent uses a retrieval tool to search active content and a separate handoff tool for requests that need a person.",
    outcome:
      "The team can change which documents inform answers through the dashboard. A conversation can also demonstrate escalation when a customer asks for a person.",
    tradeoff:
      "Retrieval depends on the policies an administrator has activated. The handoff is a simulation in this version. A production deployment would need a support queue and confirmation that a person accepted the case.",
    routes: ["Policy question", "Human request"],
    common: [
      [
        "Conversation",
        "React / FastAPI",
        "The chat interface sends the message to the backend. The same conversation can contain an ordinary question or an explicit request for a person.",
        "A customer opens a chat about a delivery.",
      ],
      [
        "Tool selection",
        "LangGraph",
        "The agent can look up policy material or invoke the handoff tool. Its instructions direct explicit requests for human support to the latter.",
        "Determine whether the customer wants information or assistance.",
      ],
    ],
    branches: [
      [
        [
          "Policy search",
          "Hugging Face / Pinecone",
          "The retriever compares the query with indexed document passages and checks active book IDs. Admin changes determine which policy material is eligible.",
          "“Do you ship on weekends?” leads to a search of the active shipping policy.",
        ],
        [
          "Source context",
          "FAQ tool",
          "The tool resolves document IDs to names and packages short excerpts for the agent. Those names make the retrieved material identifiable.",
          "The context includes the shipping policy title and matching excerpt.",
        ],
        [
          "Chat reply",
          "Agent response",
          "The model uses the selected material to answer in the chat. The knowledge base supplies policy details independently of the frontend release.",
          "The customer receives an answer based on the current dispatch policy.",
        ],
      ],
      [
        [
          "Handoff",
          "Simulated tool",
          "A request to speak to a person takes the escalation path. The tool records the request and returns an acknowledgement. It does not open a live support session.",
          "“Can I talk to a person?” triggers an escalation acknowledgement.",
        ],
      ],
    ],
  },
  PIKRS: {
    field: "Pharmaceutical data",
    question: "What should a research report do when one source goes offline?",
    challenge:
      "A compound can have separate identifiers, publications and trial records across public databases. Each source has its own response format and failure modes. A single unavailable service can interrupt a sequential lookup.",
    approach:
      "I separated source-specific tools from the Python orchestrator using the Model Context Protocol (MCP). The orchestrator runs the tools concurrently, collects successful responses and assembles a common profile.",
    outcome:
      "Clients can request one structured profile through FastAPI. The intelligence endpoint uses the collected evidence for a narrative report, and individual MCP tools remain available to compatible clients.",
    tradeoff:
      "Parallel calls avoid waiting for every source in sequence, but the slowest call can still delay completion. Missing data needs explicit interpretation. A source outage cannot establish that no relevant records exist.",
    routes: ["All sources respond", "Source unavailable"],
    common: [
      [
        "Drug query",
        "FastAPI",
        "A client supplies a drug name. The API separates a structured profile request from an intelligence request that also calls the language model.",
        "A researcher requests a profile for aspirin.",
      ],
      [
        "Parallel lookups",
        "Python / MCP",
        "The orchestrator starts independent tools together using asyncio.gather. PubChem covers compound information, RxNorm supplies identifiers, and PubMed and ClinicalTrials.gov provide research context.",
        "One name starts multiple independent database lookups.",
      ],
    ],
    branches: [
      [
        [
          "Collect records",
          "MCP clients",
          "Each tool adapts its service response into a source-specific result. The collector keys the successful results by source so the aggregator can distinguish them.",
          "Compound data, identifiers and publication records arrive separately.",
        ],
        [
          "Unified profile",
          "Pydantic",
          "The aggregator maps those records into a consistent response shape. Clients can use the structured result directly without a generated explanation.",
          "A single profile contains the available source records.",
        ],
        [
          "Research report",
          "AI synthesis",
          "For an intelligence request the system generates chemistry, pharmacology and safety sections from the collected profile. These summaries require source review.",
          "A researcher compares the generated sections with the underlying records.",
        ],
      ],
      [
        [
          "Isolate failure",
          "Async collector",
          "The collector handles task exceptions separately. A failed source is omitted while successful responses remain available to the aggregator.",
          "A PubMed request fails while the compound lookup succeeds.",
        ],
        [
          "Partial profile",
          "Pydantic",
          "The profile can contain the remaining records. The missing source limits what a reader can infer from this particular response.",
          "Compound details are available. Publication coverage is unknown.",
        ],
      ],
    ],
  },
};
