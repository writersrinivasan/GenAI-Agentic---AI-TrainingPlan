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
}

export interface SeedLab {
  title: string;
  description?: string;
  tools?: string;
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
        title: "Introduction to Gen AI",
        subtopics: [
          { title: "AI vs ML vs Gen AI", details: "Key differences and applications." },
          { title: "LLM vs SLM", details: "Use cases, cost, and performance trade-offs." },
          { title: "Gen AI in industry", details: "Chatbots, automation, content generation." },
        ],
      },
      {
        title: "LLM/SLM Architecture Deep Dive",
        subtopics: [
          { title: "Transformers", details: "Self-attention, positional encoding, and layers." },
          { title: "Tokenization", details: "BPE, WordPiece, and SentencePiece." },
          { title: "Embeddings", details: "How text is converted to vectors." },
        ],
      },
      {
        title: "Prompt Engineering Patterns",
        subtopics: [
          { title: "ReAct", details: "Combining reasoning and action for dynamic problem-solving." },
          { title: "Chain of Thought (CoT)", details: "Step-by-step reasoning for complex tasks." },
          { title: "Self-Reflection", details: "Agents that iterate and improve outputs." },
          { title: "Few-Shot vs Zero-Shot Prompting", details: "When and how to use each." },
        ],
      },
      {
        title: "Model Selection & Optimization",
        subtopics: [
          { title: "Choosing models", details: "Based on latency, cost, and accuracy." },
          { title: "Sampling parameters", details: "Temperature, top-p, and frequency penalty tuning." },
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
  },
  {
    dayNumber: 2,
    title: "LangChain & RAG Fundamentals",
    objective: "Build RAG systems and understand LangChain’s role in Gen AI workflows.",
    topics: [
      {
        title: "LangChain Basics",
        subtopics: [
          { title: "Chains", details: "Sequential, router, and transform chains." },
          { title: "Agents", details: "Tool usage, memory, and planning." },
          { title: "Tools", details: "Custom tool creation with @tool decorator." },
          { title: "Memory", details: "Conversation buffer, summary, and vector store memory." },
        ],
      },
      {
        title: "RAG Architecture",
        subtopics: [
          { title: "Why RAG?", details: "Limitations of LLMs and the need for external knowledge." },
          { title: "RAG pipeline", details: "Ingestion → Indexing → Retrieval → Generation." },
          { title: "Chunking strategies", details: "Fixed-size, semantic, recursive." },
          { title: "Embeddings", details: "OpenAI, Sentence Transformers, and quantization." },
        ],
      },
      {
        title: "Vector Databases",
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
  },
  {
    dayNumber: 3,
    title: "LangGraph & Advanced Agentic Workflows",
    objective: "Design stateful, multi-step agent workflows using LangGraph.",
    topics: [
      {
        title: "LangGraph Fundamentals",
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
  },
  {
    dayNumber: 4,
    title: "Enterprise RAG & Agentic Frameworks (Azure AI Search + CrewAI)",
    objective: "Deploy enterprise-grade RAG and build collaborative agent systems using CrewAI.",
    topics: [
      {
        title: "Azure AI Search",
        subtopics: [
          { title: "Indexing", details: "Structured and unstructured data." },
          { title: "Hybrid search", details: "Combining vector and keyword search." },
          { title: "Security", details: "RBAC, private endpoints, and encryption." },
          { title: "Scaling", details: "Partitioning, replicas, and query optimization." },
        ],
      },
      {
        title: "OpenAI Agents SDK",
        subtopics: [
          { title: "Agent creation", details: "Tools, memory, and planning." },
          { title: "Multi-agent systems", details: "Collaboration and task delegation." },
          { title: "Observability", details: "Logging and monitoring with LangSmith." },
        ],
      },
      {
        title: "CrewAI",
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
  },
];
