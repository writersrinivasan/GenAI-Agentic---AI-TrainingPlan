// The fixed 40-hour GenAI & Agentic AI table of contents.
// This is the master TEMPLATE all client/academic engagements clone from.
// Edit this file only when the *core* syllabus itself changes.

export interface SeedSubtopic {
  title: string;
  details?: string;
}

export interface SeedTopic {
  title: string;
  subtopics: SeedSubtopic[];
  /** Optional slug into the Concept reference library for a "deep dive" link. */
  conceptSlug?: string;
}

export interface SeedLab {
  title: string;
  description?: string;
  tools?: string;
  /** Optional slug into the Concept reference library for a "deep dive" link. */
  conceptSlug?: string;
}

export interface SeedAssignment {
  title: string;
  description?: string;
  deliverable?: string;
}

export interface SeedQuiz {
  mcqCount: number;
  topicsCovered?: string;
}

export interface SeedDay {
  dayNumber: number;
  title: string;
  objective?: string;
  topics: SeedTopic[];
  labs: SeedLab[];
  assignments: SeedAssignment[];
  quiz?: SeedQuiz;
  /** Instructor-only prep notes: sequencing rationale, learner misconceptions, scaffolding. Markdown. */
  instructorNotes?: string;
}

export const CORE_TEMPLATE_NAME = "Core GenAI & Agentic AI — 40hr (5-Day)";

export const CORE_TEMPLATE_DAYS: SeedDay[] = [
  {
    dayNumber: 1,
    title: "Gen AI Foundations & Advanced Prompt Engineering",
    objective:
      "Understand Gen AI, LLMs, SLMs, and master ReAct, Chain of Thought (CoT), and Self-Reflection prompt engineering patterns.",
    topics: [
      {
        title: "AI vs ML vs DL vs NLP vs GenAI vs Agentic AI — Foundational Taxonomy",
        conceptSlug: "ai-ml-dl-nlp-genai-taxonomy",
        subtopics: [
          { title: "The nested layer diagram", details: "AI ⊃ ML ⊃ DL, with NLP and GenAI as derived layers and Agentic AI as the outermost — taught before anything GenAI-specific." },
          { title: "Working definitions per layer", details: "Scope, example techniques, and example products at each layer." },
          { title: "Why this ordering matters", details: "Each layer is a narrowing of technique, not a replacement — sets stable vocabulary before GenAI jargon arrives." },
        ],
      },
      {
        title: "Building Blocks of LLMs",
        conceptSlug: "llm-building-blocks",
        subtopics: [
          { title: "spaCy 101 as NLP grounding", details: "A concrete, runnable classical-NLP pipeline (tokenize → tag → parse → NER → vectorize) before transformer internals." },
          { title: "Transformers", details: "Self-attention, positional encoding, and layers." },
          { title: "Tokenization", details: "BPE, WordPiece, and SentencePiece." },
          { title: "Embeddings", details: "Static (spaCy-style) vs contextual (transformer-produced) vectors." },
        ],
      },
      {
        title: "Complete Prompt Engineering",
        conceptSlug: "prompt-engineering-patterns",
        subtopics: [
          { title: "ReAct", details: "Combining reasoning and action for dynamic problem-solving." },
          { title: "Chain of Thought (CoT)", details: "Step-by-step reasoning for complex tasks." },
          { title: "Self-Reflection", details: "Agents that iterate and improve outputs." },
          { title: "Few-Shot vs Zero-Shot Prompting", details: "When and how to use each." },
          { title: "Role / System Prompting", details: "Separating system-level instructions from user-turn content." },
          { title: "Structured Output Prompting", details: "JSON mode, function-calling/tool schemas, output parsers." },
          { title: "Prompt Chaining & Composability", details: "Decomposing one task into a sequence of smaller prompts — prompt engineering's simplest form of orchestration." },
          { title: "Meta-Prompting", details: "Using a prompt to generate or improve another prompt." },
          { title: "Negative / Constraint Prompting", details: "\"Don't do X\" instructions and guardrail phrasing, with known reliability caveats." },
          { title: "Prompt Evaluation & Iteration", details: "Rubric-based scoring and before/after comparison as a first-class prompting skill." },
          { title: "Reducing Hallucination via Personalization", details: "Standing custom instructions (ChatGPT, Claude, Gemini) instead of re-typed per-prompt constraints." },
        ],
      },
      {
        title: "Orchestration Fundamentals",
        conceptSlug: "orchestration",
        subtopics: [
          { title: "What orchestration solves", details: "Sequencing/control flow, state sharing, and failure handling/recovery." },
          { title: "Agent-to-agent (A2A) communication", details: "Shared state vs message/task handoff, plus emerging standardized protocols (MCP, A2A)." },
          { title: "The throughline for the week", details: "Day 2's chains, Day 3's LangGraph, and Day 4's CrewAI/OpenAI Agents SDK are four orchestration engines for the same problem — introduced here with no hands-on lab yet, intentionally." },
        ],
      },
      {
        title: "Model Selection & Optimization",
        conceptSlug: "choosing-an-llm",
        subtopics: [
          { title: "Choosing models", details: "Based on latency, cost, and accuracy." },
          { title: "Sampling parameters", details: "Temperature, top-p, and frequency penalty tuning." },
          { title: "Full decision framework", details: "Hosting constraint → capability fit → latency → cost at volume → context window → fine-tuning → licensing." },
        ],
      },
    ],
    labs: [
      {
        title: "Lab 1: ReAct Pattern Implementation",
        description: "Build a ReAct agent to answer questions by reasoning and searching the web.",
        tools: "OpenAI API, requests for web searches",
      },
      {
        title: "Lab 2: Chain of Thought for Math Problems",
        description: "Solve multi-step math problems using CoT.",
        tools: "OpenAI API, Python scripts",
      },
      {
        title: "Lab 3: Self-Reflecting Code Review Agent",
        description: "Create an agent that reviews Python code, identifies errors, and iteratively improves suggestions.",
        tools: "OpenAI API, AST (Abstract Syntax Tree) module",
      },
      {
        title: "Lab 4: Prompt Engineering Challenge",
        description: "Design prompts for a customer support chatbot using all three patterns.",
        tools: "Jupyter Notebook, OpenAI Playground",
      },
      {
        title: "Hands-On Exercise: Four AI App Builder Projects",
        description:
          "Participants build four small projects, one per tool, in order: Lovable → Replit (Agent) → Bolt.new → Emergent. Same/similar prompt across all four — the point is to feel how differently each tool interprets, retains, and acts on context and prompts.",
        tools: "Lovable, Replit Agent, Bolt.new, Emergent",
        conceptSlug: "ai-app-builders",
      },
    ],
    assignments: [
      {
        title: "Assignment 1: Prompt Library for Customer Support",
        description:
          "Create a Jupyter Notebook with 10+ prompt templates for: order status inquiries, troubleshooting guides, refund requests. Evaluate outputs for clarity, accuracy, and conciseness.",
        deliverable: "Notebook + evaluation report",
      },
      {
        title: "Assignment 2: Debugging Prompts",
        description: "Fix 5 poorly performing prompts (provided) to improve response quality.",
        deliverable: "Before/after prompt comparisons + explanations",
      },
    ],
    quiz: {
      mcqCount: 30,
      topicsCovered: "LLM/SLM fundamentals; ReAct, CoT, and Self-Reflection patterns; Prompt optimization techniques.",
    },
    instructorNotes: `**Sequencing rationale.** This day deliberately withholds tools, memory, and external knowledge — everything is prompt-only. That's the right constraint: it forces learners to build a correct mental model of *what the model itself can and can't do* before Day 2 introduces RAG as the fix for the "can't" half. Skipping this discipline (e.g. jumping straight to LangChain) tends to produce learners who reach for a framework to solve a problem that's actually a prompting problem.

**Likely misconceptions**
- Conflating CoT with ReAct — CoT is pure reasoning-in-text with no action/tool step; ReAct interleaves reasoning with an actual action (e.g. a search call). Lab 1 (ReAct, web search) and Lab 2 (CoT, math, no tools) are back-to-back specifically to force this distinction through contrast rather than definition.
- Treating "Self-Reflection" as just "ask it to double-check" — the value is the *iterate-and-revise loop* (Lab 3's code-review agent), not a single extra pass. Worth explicitly naming the failure mode where a single reflection pass just produces confident-sounding restatement of the same answer.
- Assuming higher temperature always means "more creative/better" — the Model Selection subtopic should tie sampling parameters to concrete failure modes (repetition at low temp, incoherence at high temp) rather than a vague creativity dial.

**Scaffolding suggestion.** Assignment 2 (debugging 5 broken prompts) works best placed *after* learners have done all four labs, not concurrently — it's a transfer task that tests whether the three patterns generalize beyond the guided lab scenarios, so front-loading it risks turning it into a fourth guided lab instead of an assessment of transfer.

**Why taxonomy and orchestration are introduced before any framework.** Both additions to the original template are advance-organizer moves, not content for their own sake. The AI/ML/DL/NLP taxonomy gives learners (and, in corporate engagements, client stakeholders) a stable vocabulary before it gets muddied by GenAI-specific jargon — the recurring failure mode this prevents is learners using "AI" and "GenAI" interchangeably in week-3 client conversations. Orchestration is named on Day 1 with **no hands-on lab yet** — that gap is intentional: the goal is that when Day 2's chains, Day 3's LangGraph, and Day 4's CrewAI/OpenAI Agents SDK show up, learners recognize each as "another orchestration engine" rather than as an unrelated tool to memorize from scratch. Revisit the orchestration framing explicitly on Day 3 ("this is your second orchestration engine, not your first") — the likeliest failure mode otherwise is learners quietly concluding "orchestration = LangGraph" because that's the first day the word is used as a framework's headline feature.`,
  },
  {
    dayNumber: 2,
    title: "LangChain & RAG Fundamentals",
    objective: "Build RAG systems and understand LangChain’s role in Gen AI workflows.",
    topics: [
      {
        title: "LangChain Basics",
        conceptSlug: "langchain",
        subtopics: [
          { title: "Chains", details: "Sequential, router, and transform chains." },
          { title: "Agents", details: "Tool usage, memory, and planning." },
          { title: "Tools", details: "Custom tool creation with @tool decorator." },
          { title: "Memory", details: "Conversation buffer, summary, and vector store memory." },
        ],
      },
      {
        title: "RAG Architecture",
        conceptSlug: "rag-architecture",
        subtopics: [
          { title: "Why RAG?", details: "Limitations of LLMs and the need for external knowledge." },
          { title: "RAG pipeline", details: "Ingestion → Indexing → Retrieval → Generation." },
          { title: "Chunking strategies", details: "Fixed-size, semantic, recursive." },
          { title: "Embeddings", details: "OpenAI, Sentence Transformers, and quantization." },
        ],
      },
      {
        title: "Vector Databases",
        conceptSlug: "vector-databases",
        subtopics: [
          { title: "ChromaDB", details: "Setup, indexing, and querying." },
          { title: "FAISS", details: "Local vector search for large datasets." },
          { title: "Hybrid search", details: "Combining keyword and vector search." },
        ],
      },
      {
        title: "LangChain + RAG",
        subtopics: [
          { title: "Document loaders", details: "PDF, HTML, Markdown." },
          { title: "Text splitters", details: "Optimizing chunk size and overlap." },
          { title: "Retrievers", details: "Similarity search, MMR, and filtering." },
          { title: "Prompt templates for RAG", details: "Grounding LLM responses with context." },
        ],
      },
    ],
    labs: [
      {
        title: "Lab 1: Document Indexing with ChromaDB",
        description: "Index a 100-page product manual (PDF) using ChromaDB.",
        tools: "pypdf, ChromaDB, LangChain",
      },
      {
        title: "Lab 2: RAG Q&A System for FAQs",
        description: "Build a Q&A system for a company FAQ document.",
        tools: "LangChain, ChromaDB, OpenAI API",
      },
      {
        title: "Lab 3: Hybrid Search with Metadata Filtering",
        description: 'Implement hybrid search (keyword + vector) with metadata filters (e.g., "product category").',
        tools: "ChromaDB, LangChain",
      },
      {
        title: "Lab 4: Multi-Document RAG",
        description: "Extend the RAG system to handle multiple document types (PDFs, CSVs, text files).",
        tools: "LangChain document loaders, ChromaDB",
      },
      {
        title: "Hands-On: No-Code App Building with PartyRock",
        description:
          "Amazon PartyRock (an Amazon Bedrock playground) — describe an app in text, get a working, shareable, mobile-optimized generative AI app, no account or code required. Positioned right after the LangChain/RAG concepts: PartyRock apps are themselves small RAG/chain pipelines under the hood (prompt chaining between widgets, model selection per widget), making the day's abstract pipeline concrete before Lab 1's manual ChromaDB build.",
        tools: "Amazon PartyRock (Bedrock)",
      },
    ],
    assignments: [
      {
        title: "Assignment 1: RAG System for Product Manuals",
        description:
          "Build a RAG system for a 200-page product manual. Include a document ingestion pipeline, chunking optimization (experiment with 3 strategies), and evaluation metrics (relevance, faithfulness).",
        deliverable: "Python script + evaluation report",
      },
      {
        title: "Assignment 2: RAG vs Non-RAG Comparison",
        description: "Compare LLM responses with and without RAG for 10 queries.",
        deliverable: "Comparison table + analysis",
      },
    ],
    quiz: {
      mcqCount: 30,
      topicsCovered: "LangChain components (chains, agents, tools); RAG pipelines and vector databases; Chunking and embedding strategies.",
    },
    instructorNotes: `**Orchestration throughline.** This day's chains/agents are the simplest orchestration engine of the four the course covers — see the Orchestration concept page's throughline table for how it relates to LangGraph, CrewAI, and the OpenAI Agents SDK.

**Sequencing rationale.** This day answers Day 1's implicit question ("how do I get the model to use knowledge it wasn't trained on?") with the single dominant industry pattern (RAG), and deliberately does it *without* LangGraph — chains and simple agents are enough here, state and control flow are withheld until Day 3. That keeps RAG's core idea (retrieval improves grounding) from getting tangled up with orchestration complexity too early.

**Likely misconceptions**
- Treating chunk size as a fixed "best practice" number rather than a variable to tune per document type — Assignment 1 explicitly requires comparing 3 chunking strategies for this reason; if a cohort skips the comparison and just picks one, the lesson (that chunking is an empirical trade-off between context completeness and retrieval precision) is lost.
- Believing RAG "adds facts to the model" rather than "retrieves and inserts context the model reasons over" — this distinction matters because it explains why RAG can't fix an LLM that reasons poorly over correct context, only one that lacked the context at all. Worth stating explicitly before Lab 2, since the FAQ Q&A lab will otherwise look like it "taught" the model something.
- Conflating hybrid search with just "using two databases" — it's specifically keyword (BM25-style) + vector fused into one ranking, and Lab 3's metadata filtering is a third, independent lever (structured filter vs ranking) that learners often merge with hybrid search itself.

**Scaffolding suggestion.** Assignment 2 (RAG vs non-RAG comparison) is cheap to run and high-signal — consider pulling a version of it *earlier*, even before Lab 1, as a hook that makes the day's motivation concrete before any implementation detail lands.`,
  },
  {
    dayNumber: 3,
    title: "LangGraph & Advanced Agentic Workflows",
    objective: "Design stateful, multi-step agent workflows using LangGraph.",
    topics: [
      {
        title: "LangGraph Fundamentals",
        conceptSlug: "langgraph",
        subtopics: [
          { title: "Nodes", details: "Tasks, tools, and sub-workflows." },
          { title: "Edges", details: "Conditional routing and state transitions." },
          { title: "State management", details: "Persisting and resuming workflows." },
        ],
      },
      {
        title: "Advanced Agentic Patterns",
        subtopics: [
          { title: "Human-in-the-Loop", details: "Approval nodes for critical decisions." },
          { title: "Checkpointing", details: "Saving and resuming long-running workflows." },
          { title: "Parallel Execution", details: "Running multiple agents simultaneously." },
        ],
      },
      {
        title: "Debugging & Observability",
        subtopics: [
          { title: "Visualizing workflows", details: "With LangSmith." },
          { title: "Logging and error handling", details: "" },
          { title: "Performance optimization", details: "Latency, token usage." },
        ],
      },
      {
        title: "Real-World Workflows",
        subtopics: [
          { title: "Research pipelines", details: "Web search → summarization → report generation." },
          { title: "Customer support", details: "Ticket routing → agent assignment → resolution." },
        ],
      },
    ],
    labs: [
      {
        title: "Lab 1: Linear Workflow for Data Processing",
        description: "Build a 3-step data cleaning pipeline (extract → transform → load).",
        tools: "LangGraph, Pandas",
      },
      {
        title: "Lab 2: Conditional Branching for Dynamic Decisions",
        description: "Create a workflow that routes queries based on sentiment analysis.",
        tools: "LangGraph, Hugging Face sentiment model",
      },
      {
        title: "Lab 3: Human-in-the-Loop Approval System",
        description: "Design a content moderation workflow with human approval for flagged content.",
        tools: "LangGraph, FastAPI (for approval UI)",
      },
      {
        title: "Lab 4: Multi-Agent Research Pipeline",
        description: "Build a 3-agent system (researcher, writer, editor) to generate a report.",
        tools: "LangGraph, OpenAI API, ChromaDB",
      },
    ],
    assignments: [
      {
        title: "Assignment 1: Recruitment Pipeline Workflow",
        description:
          "Design a LangGraph workflow for: resume screening (agent 1), interview scheduling (agent 2), candidate evaluation (agent 3).",
        deliverable: "LangGraph code + workflow diagram",
      },
      {
        title: "Assignment 2: Debugging a Broken Workflow",
        description: "Fix a provided LangGraph workflow with 3 intentional bugs.",
        deliverable: "Debugged code + explanation of fixes",
      },
    ],
    quiz: {
      mcqCount: 30,
      topicsCovered: "LangGraph nodes, edges, and state management; Human-in-the-loop and checkpointing; Multi-agent collaboration patterns.",
    },
    instructorNotes: `**Orchestration throughline.** This is learners' second orchestration engine, not their first — LangChain's chains/agents on Day 2 were the first. Worth restating explicitly, since "orchestration = LangGraph" is the default (mis)conclusion learners reach if Day 1's framing wasn't retained.

**Sequencing rationale.** Day 2 gave learners a single-shot pattern (retrieve → generate). Day 3's entire job is to break the assumption that agent execution is linear and stateless. The lab progression (linear → conditional → human-gated → multi-agent) is a clean complexity ramp and shouldn't be reordered — each lab adds exactly one new control-flow primitive to the previous one's base.

**Likely misconceptions**
- Treating "state" as just "conversation history" (a Day 1/2 concept carried over) rather than an explicit, typed object that nodes read and write — LangGraph's state management is closer to a reducer pattern than to chat memory, and conflating the two causes learners to under-design their state schema in Lab 1 before it bites them in Lab 4.
- Assuming checkpointing and human-in-the-loop are the same mechanism because both "pause" execution — checkpointing is about durability/resumability (surviving a crash or long wait), HITL is about a deliberate control gate requiring external input. Lab 3 isolates HITL; worth contrasting explicitly against checkpointing rather than assuming the distinction is obvious from doing both labs.
- Multi-agent (Lab 4, Assignment 1) getting confused with "just calling the LLM multiple times in a loop" — the actual teaching point is role specialization + explicit handoff via graph edges, not repetition. This is also where CrewAI (Day 4) will look confusingly similar from the outside; worth flagging *now* that LangGraph's multi-agent is graph-based and explicit, while CrewAI's (next day) is role/process-based and more implicit, so the contrast lands as "two philosophies" rather than "redundant tools."

**Scaffolding suggestion.** Assignment 2 (debug 3 intentional bugs) is a strong formative check — consider having learners self-diagnose before revealing which 3 bugs exist, since knowing the count changes the search strategy from "understand the workflow" to "hunt for exactly 3 things."`,
  },
  {
    dayNumber: 4,
    title: "Enterprise RAG & Agentic Frameworks (Azure AI Search + CrewAI)",
    objective: "Deploy enterprise-grade RAG and build collaborative agent systems using CrewAI.",
    topics: [
      {
        title: "Azure AI Search",
        conceptSlug: "azure-ai-search",
        subtopics: [
          { title: "Indexing", details: "Structured and unstructured data." },
          { title: "Hybrid search", details: "Combining vector and keyword search." },
          { title: "Security", details: "RBAC, private endpoints, and encryption." },
          { title: "Scaling", details: "Partitioning, replicas, and query optimization." },
        ],
      },
      {
        title: "OpenAI Agents SDK",
        conceptSlug: "openai-agents-sdk",
        subtopics: [
          { title: "Agent creation", details: "Tools, memory, and planning." },
          { title: "Multi-agent systems", details: "Collaboration and task delegation." },
          { title: "Observability", details: "Logging and monitoring with LangSmith." },
        ],
      },
      {
        title: "CrewAI",
        conceptSlug: "crewai",
        subtopics: [
          { title: "Role-based agents", details: "Assigning roles (e.g., researcher, writer)." },
          { title: "Task delegation", details: "Hierarchical and sequential processes." },
          { title: "Tools", details: "Custom tool integration (e.g., web search, database queries)." },
        ],
      },
      {
        title: "Deployment & Monitoring",
        subtopics: [
          { title: "CI/CD for Gen AI", details: "GitHub Actions, Docker." },
          { title: "Cost optimization", details: "Token usage, caching, and model selection." },
          { title: "Monitoring", details: "Latency, errors, and user feedback." },
        ],
      },
    ],
    labs: [
      {
        title: "Lab 1: Azure AI Search Indexing",
        description: "Index a dataset of 500+ documents with metadata.",
        tools: "Azure AI Search, Python SDK",
      },
      {
        title: "Lab 2: Hybrid Search with Azure AI Search",
        description: "Implement hybrid search for a product catalog.",
        tools: "Azure AI Search, LangChain",
      },
      {
        title: "Lab 3: CrewAI Content Generation Team",
        description: "Build a 3-agent team (researcher, writer, editor) to generate blog posts.",
        tools: "CrewAI, OpenAI API",
      },
      {
        title: "Lab 4: Deploying a RAG System on Azure",
        description: "Containerize a RAG app and deploy it to Azure App Service.",
        tools: "Docker, Azure CLI, GitHub Actions",
      },
    ],
    assignments: [
      {
        title: "Assignment 1: Enterprise Knowledge Copilot",
        description:
          "Build a RAG system for internal company documents using Azure AI Search. Include hybrid search, role-based access control (RBAC), and cost monitoring.",
        deliverable: "Azure deployment + documentation",
      },
      {
        title: "Assignment 2: CrewAI Research Assistant",
        description:
          "Design a CrewAI team to fetch latest industry news (agent 1), summarize key points (agent 2), and generate a report (agent 3).",
        deliverable: "CrewAI code + sample report",
      },
    ],
    quiz: {
      mcqCount: 30,
      topicsCovered: "Azure AI Search indexing and hybrid search; CrewAI roles, tasks, and tools; Deployment and monitoring best practices.",
    },
    instructorNotes: `**Orchestration throughline.** CrewAI and the OpenAI Agents SDK are this course's third and fourth orchestration engines — higher-level than LangGraph's explicit graphs, using role-based delegation and native agent-to-agent handoffs respectively.

**Sequencing rationale.** Day 4 is where "it works on my laptop" (Days 2–3's ChromaDB/local execution) becomes "it works in production." Two independent upgrades happen in parallel — the retrieval layer (ChromaDB/FAISS → Azure AI Search) and the orchestration layer (LangGraph → CrewAI/OpenAI Agents SDK) — and it's worth being explicit that these are separable upgrades a real engagement might adopt independently (e.g. a client might want Azure AI Search but keep LangGraph, not CrewAI).

**Likely misconceptions**
- Assuming CrewAI replaces LangGraph rather than sitting at a different point on the explicit-graph vs role-based-abstraction spectrum (flagged already in Day 3) — reinforce the contrast directly in Lab 3, since learners will otherwise default to whichever framework they used most recently.
- Treating "enterprise-grade" as solely about scale (500+ documents in Lab 1) rather than the security/governance dimension (RBAC, private endpoints) that Assignment 1 actually grades on — cost monitoring and RBAC are easy to bolt on last and skip under time pressure, but they're graded requirements, not stretch goals.
- Underestimating deployment/CI-CD as "just DevOps, not my job" — for an instructor audience this is often the least practiced skill in the room; Lab 4 (containerize + deploy) is likely the pacing bottleneck of the day and may need the most buffer time in a live delivery.

**Scaffolding suggestion.** Given two assignments each requiring real Azure/CrewAI setup, confirm cloud credentials and quota are provisioned *before* the day starts — this is the first day where account-provisioning friction (Azure subscription, API keys) can eat lab time that has nothing to do with the actual learning objective.`,
  },
  {
    dayNumber: 5,
    title: "Capstone Project & Industry Readiness",
    objective: "Build and present an end-to-end Gen AI application using all learned concepts.",
    topics: [
      {
        title: "Capstone Project Options",
        subtopics: [
          {
            title: "Option 1: Enterprise Knowledge Copilot",
            details:
              "Tech Stack: RAG + Azure AI Search + LangChain. Features: hybrid search for internal documents, role-based access (HR, engineering), deployment on Azure with monitoring.",
          },
          {
            title: "Option 2: AI Recruitment Pipeline",
            details:
              "Tech Stack: CrewAI + LangGraph + OpenAI Agents SDK. Features: resume screening (CrewAI), interview scheduling (LangGraph workflow), candidate evaluation (OpenAI Agents).",
          },
          {
            title: "Option 3: Customer Support Automation",
            details:
              "Tech Stack: OpenAI Agents SDK + Azure AI Foundry. Features: multi-agent ticket routing, RAG for knowledge base queries, deployment with auto-scaling.",
          },
        ],
      },
      {
        title: "Project Workflow",
        subtopics: [
          { title: "Design", details: "Define user personas, use cases, tech stack; create a system architecture diagram." },
          { title: "Build", details: "Implement RAG/agents, cloud deployment, and monitoring; use GitHub for version control." },
          { title: "Test", details: "Evaluate accuracy, latency, and cost; conduct user testing (peers or instructors)." },
          {
            title: "Present",
            details: "10-minute demo + 5-minute Q&A. Deliverables: code repository, deployment URL (Azure/AWS), presentation slides.",
          },
        ],
      },
      {
        title: "Assessment Criteria",
        subtopics: [
          { title: "Code Quality & Documentation", details: "Weight: 25%" },
          { title: "RAG/Agent Performance", details: "Weight: 25%" },
          { title: "Cloud Deployment", details: "Weight: 20%" },
          { title: "Presentation Clarity", details: "Weight: 15%" },
          { title: "Innovation & Creativity", details: "Weight: 15%" },
        ],
      },
      {
        title: "Software/Tools Checklist",
        subtopics: [
          { title: "Python", details: "Python 3.12.2, Jupyter Notebook, VS Code" },
          { title: "LLM APIs", details: "OpenAI API, Hugging Face Hub" },
          { title: "Agentic Frameworks", details: "LangChain, LangGraph, CrewAI, OpenAI Agents SDK" },
          { title: "RAG", details: "ChromaDB, FAISS, Azure AI Search" },
          { title: "Cloud", details: "Azure (AI Foundry, App Service), AWS (SageMaker), Docker, GitHub Actions" },
          { title: "Observability", details: "LangSmith, Azure Monitor" },
          { title: "Misc.", details: "Git/GitHub, Pandas, NumPy, FastAPI, Redis (for caching)" },
        ],
      },
    ],
    labs: [
      {
        title: "Capstone Build Sprint",
        description: "Full-day guided build time for the chosen capstone project option.",
        tools: "Per chosen tech stack",
      },
    ],
    assignments: [
      {
        title: "Capstone Project Submission",
        description: "Deliver the end-to-end Gen AI application built across the day.",
        deliverable: "Code repository + deployment URL + presentation slides",
      },
    ],
    instructorNotes: `**Orchestration throughline.** The capstone is where learners choose the right orchestration engine(s) — LangChain, LangGraph, CrewAI, OpenAI Agents SDK — for their chosen project, applying the throughline named on Day 1 rather than being told which one to use.

**Sequencing rationale.** Each capstone option is engineered to force integration of a *specific* subset of Days 1–4 rather than everything at once — Enterprise Knowledge Copilot leans RAG/Azure (Days 2, 4), AI Recruitment Pipeline leans multi-agent orchestration (Days 3, 4's CrewAI/OpenAI Agents SDK), Customer Support Automation leans OpenAI Agents SDK + Azure AI Foundry deployment. The option choice is effectively a proxy for "which half of the week do you want to demonstrate mastery of" — worth making that explicit to learners when they pick, since picking based on interest alone (rather than which skills they're weaker on) wastes the capstone's diagnostic value.

**Likely misconceptions**
- Treating the capstone as "build something new" rather than "integrate and productionize what was already built in Days 1–4's labs" — cohorts that start from a blank repo on Day 5 morning are almost always the ones that miss the deployment/monitoring rubric weight (20%) because they run out of time before getting past the RAG/agent logic (25%).
- Underweighting the 5-minute Q&A as a formality — for an instructor/expert audience specifically, Q&A performance is often more diagnostic of real understanding than the demo itself, since the demo can be over-rehearsed.

**Scaffolding suggestion.** Consider having learners commit to a capstone option at the *end* of Day 4, not the start of Day 5 — this converts Day 4's labs from generic practice into option-specific groundwork and buys back build time on the capstone day itself, which is the tightest day in the template.`,
  },
];

export const CORE_TEMPLATE_NOTES = `## Arc

The five days form a deliberate build: **foundations → single-agent RAG → stateful multi-step agents → enterprise-grade deployment → synthesis**. Each day's labs consume the previous day's concepts as tools rather than reintroducing them — the main sequencing constraint to preserve if this template is ever re-ordered for a shorter engagement.

| Day | Title | Core shift |
|---|---|---|
| 1 | GenAI Foundations & Advanced Prompt Engineering | Mental model of LLMs + reasoning patterns (ReAct, CoT, Self-Reflection) with no external tools/memory yet |
| 2 | LangChain & RAG Fundamentals | Adds external knowledge — chains, RAG pipeline, vector DBs |
| 3 | LangGraph & Advanced Agentic Workflows | Adds state, control flow, human-in-the-loop, multi-agent coordination |
| 4 | Enterprise RAG & Agentic Frameworks (Azure AI Search + CrewAI) | Adds production concerns — enterprise search, role-based multi-agent teams, deployment/monitoring |
| 5 | Capstone Project & Industry Readiness | Integrates everything into one deployed, presented project |

## Assessment shape

Every day (1–4) closes with a 30-question MCQ quiz on that day's topics — Day 5 has no quiz, replaced by the capstone submission and its own weighted rubric.

## Where engagement customization typically diverges

Likely axes: hours/day (compressing 8hr/day into shorter sessions spreads days further apart or drops subtopics), notes (client-specific context), and per-day/topic/lab overrides on the cloned engagement. Corporate engagements likely trim toward the client's actual stack (e.g. drop Azure AI Search if the client is AWS-only); academic engagements likely keep full breadth but slow the pace across a semester.

## Tooling footprint

OpenAI API, LangChain, LangGraph, CrewAI, OpenAI Agents SDK, ChromaDB, FAISS, Azure AI Search, LangSmith, Docker, Azure App Service/AWS SageMaker, GitHub Actions.`;
