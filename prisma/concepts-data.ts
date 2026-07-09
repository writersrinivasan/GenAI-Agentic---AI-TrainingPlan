// Cross-cutting reference library — frameworks, architecture patterns, and
// engagement customization guidance referenced from multiple days/topics.
// Edit here when the underlying concept understanding changes, not per-day.

export interface SeedConcept {
  slug: string;
  title: string;
  tags: string;
  body: string;
}

export const CONCEPTS: SeedConcept[] = [
  {
    slug: "prompt-engineering-patterns",
    title: "Complete Prompt Engineering (Reasoning Patterns + Full Topic List)",
    tags: "genai, prompt-engineering",
    body: `Taught on Day 1, positioned after [Building Blocks of LLMs](/concepts/llm-building-blocks) and before [Orchestration](/concepts/orchestration) — the complete prompt engineering topic, not just the four reasoning patterns below.

## Reasoning patterns (the original four)

- **Chain of Thought (CoT)** — eliciting step-by-step reasoning in the output before the final answer, purely through prompting (or model-native reasoning). No external action. Best taught against math/logic problems (Lab 2) where the reasoning trace is independently checkable.
- **ReAct (Reason + Act)** — interleaves CoT-style reasoning with actual actions (tool calls, searches) and their observations, in a loop: Thought → Action → Observation → Thought → ... This is the precursor concept to full agentic tool use; it's "CoT with a hand reaching out of the model."
- **Self-Reflection** — the model critiques and revises its own prior output, ideally against an explicit rubric or test rather than a vague "check your work." The teaching risk is learners treating one reflection pass as sufficient — real self-reflection setups often loop until a stopping criterion (tests pass, critique is empty) is met.
- **Few-Shot vs Zero-Shot** — whether the prompt includes worked examples. The instructive trade-off for a technical audience: few-shot costs context/tokens and can overfit the model to the *examples'* surface pattern rather than the underlying task; zero-shot is cheaper but relies more on the base model's instruction-following.

## Complete prompt engineering topic list (as taught)

Beyond the four reasoning patterns above, Day 1's prompt engineering coverage extends to:

- **Role / System Prompting** — separating system-level instructions (persona, constraints, tone) from user-turn content. Worth teaching explicitly *why* this separation matters technically, not just stylistically: most providers weight system-role instructions more heavily during instruction-following, so "the same words" land differently depending on which role they're placed in.
- **Structured Output Prompting** — constraining output to a schema (JSON mode, function-calling/tool schemas, output parsers). This is the concrete mechanism behind [LangChain's tool definitions](/concepts/langchain) and every framework's tool-calling later in the week — worth flagging as a preview, not a standalone Day 2 surprise.
- **Prompt Chaining & Composability** — decomposing one complex task into a sequence of smaller, single-purpose prompts, each consuming the previous one's output. This is prompt engineering's simplest form of [orchestration](/concepts/orchestration) — the natural bridge from "a single good prompt" to "a workflow of prompts," and worth explicitly named as such right before Orchestration is introduced.
- **Meta-Prompting** — using a prompt to generate or improve another prompt ("rewrite this prompt to be more specific about X"). Practically useful for the prompt-debugging work in Day 1 Assignment 2.
- **Negative / Constraint Prompting** — explicit "don't do X" instructions and guardrail phrasing. Worth teaching the known failure mode here: negative instructions are less reliable than positive reframing (telling a model what *to* do instead of only what *not* to do), because the model still has to process and represent the negated content.
- **Prompt Evaluation & Iteration** — rubric-based scoring and before/after comparison, i.e. the actual grading criteria of Assignment 1's evaluation report and Assignment 2's before/after comparisons — evaluation is taught as a first-class prompting skill, not just an assignment deliverable.
- **Reducing Hallucination via Personalization** — giving the LLM standing notes/custom instructions (ChatGPT Custom Instructions, Claude Project instructions, Gemini Saved info) so accuracy constraints apply on every turn rather than being retyped per prompt. Full deep dive: [hallucination-mitigation](/concepts/hallucination-mitigation).

## Prompt engineering tools

- **Prompt Maker** — prompt drafting/optimization tool: takes a rough instruction and restructures it into a clearer, more specific prompt, the practical complement to the Meta-Prompting pattern above (a tool that does meta-prompting for you). *Open item: confirm which specific "Prompt Maker" product/URL is used in class — several tools share this generic name (standalone sites, Claude Console's built-in prompt generator, browser extensions), and the exact one determines what to demo live.*

## Where this shows up later

These patterns are the conceptual seeds for everything downstream: ReAct → agentic tool use → [LangChain](/concepts/langchain) agents → [LangGraph](/concepts/langgraph) nodes/edges. Self-Reflection → the "critic" role that reappears in [CrewAI](/concepts/crewai) multi-agent teams (e.g. an editor agent). Prompt Chaining → the simplest possible instance of [Orchestration](/concepts/orchestration), taught immediately after this topic for exactly that reason. Structured Output → the mechanism behind every framework's tool-calling for the rest of the week. Framing Day 1 explicitly as "the primitives you'll see recomposed all week" is a strong hook.

## Open notes

- Worth adding a dedicated page on structured output / function-calling schemas specifically if client engagements start asking about provider-specific JSON mode differences (OpenAI vs Anthropic vs others) — currently covered here at the concept level only.`,
  },
  {
    slug: "rag-architecture",
    title: "RAG Architecture",
    tags: "genai, rag",
    body: `Core topic of Day 2; the enterprise-grade version reappears on Day 4 with [Azure AI Search](/concepts/azure-ai-search) replacing local vector stores.

## Pipeline

**Ingestion → Indexing → Retrieval → Generation.**

- **Ingestion:** load documents (PDF, HTML, Markdown — LangChain document loaders), normalize to text.
- **Indexing:** chunk the text, embed each chunk, store vectors (+ metadata) in a [vector database](/concepts/vector-databases).
- **Retrieval:** embed the query, search for nearest chunks (similarity, MMR for diversity, optionally filtered by metadata), optionally re-rank.
- **Generation:** insert retrieved chunks into the prompt as grounding context, generate the answer.

## Step-by-step, with the decision at each stage

The four-stage pipeline above is the headline; each stage actually involves a decision worth surfacing explicitly rather than leaving implicit in the labs:

1. **Ingestion** — pull raw documents in (PDF, HTML, Markdown, CSV...). *Decision:* which loader per format, and whether to strip boilerplate (headers/footers/nav) before it pollutes chunks downstream.
2. **Chunking** — split cleaned text into chunks. *Decision:* strategy (fixed/semantic/recursive, below) and size/overlap — the single highest-leverage tuning knob in the whole pipeline, which is why Day 2 Assignment 1 requires comparing three.
3. **Embedding** — convert each chunk to a vector. *Decision:* which embedding model (OpenAI vs open-source Sentence Transformers) — trades off cost/latency against retrieval quality, and the choice must stay consistent between indexing and query time (embedding a query with a different model than indexed the corpus silently breaks retrieval).
4. **Indexing** — write vectors + metadata to a [vector store](/concepts/vector-databases). *Decision:* what metadata to attach now (category, date, source) — this is what later enables the metadata filtering in Lab 3, and it's much cheaper to attach at indexing time than to retrofit later.
5. **Retrieval** — embed the incoming query, search the index. *Decision:* similarity search vs MMR (Maximal Marginal Relevance, trades pure relevance for result diversity) vs [hybrid (keyword + vector)](/concepts/vector-databases#hybrid-search); how many chunks (top-k) to pull.
6. **Augmentation** — insert retrieved chunks into a prompt template. *Decision:* how to format/order the context (most-relevant-first vs original-document-order), and how explicitly to instruct the model to only answer from the given context (ties to [hallucination mitigation](/concepts/hallucination-mitigation)).
7. **Generation** — the LLM produces the answer. *Decision:* whether to require citations/source attribution in the output, which is what Day 2 Assignment 1's faithfulness evaluation actually grades.

Stages 1-4 run once per document set (indexing); stages 5-7 run once per query. Worth naming that split explicitly before Lab 1 — see the same point made concretely in [LangChain's step-by-step walkthrough](/concepts/langchain#step-by-step-how-a-langchain-rag-chain-actually-executes).

## Chunking strategies

- **Fixed-size** — simplest, cheapest, but can split semantic units mid-thought.
- **Semantic** — chunk boundaries follow meaning (paragraph/section breaks, embedding-similarity drops) — better retrieval precision, more preprocessing cost.
- **Recursive** — hierarchical splitting (try large boundaries first, recurse into smaller ones only where needed) — a practical middle ground, what LangChain's \`RecursiveCharacterTextSplitter\` implements.

The curriculum treats chunk size/strategy as an empirical, per-corpus decision rather than a fixed best practice — Day 2 Assignment 1 requires comparing 3 strategies for exactly this reason.

## The core misconception to preempt

RAG does not add facts *into* the model — it retrieves relevant context and inserts it into the prompt, and the model still has to reason correctly over that context. This means RAG fixes "the model didn't know this" but not "the model reasons badly." Conflating the two leads learners to over-trust RAG outputs and under-invest in evaluation (relevance, faithfulness — the two metrics Day 2's Assignment 1 explicitly grades).

## Where this shows up later

Day 4 swaps the retrieval layer for [Azure AI Search](/concepts/azure-ai-search) (adds RBAC, scaling, hybrid search at enterprise scale) while keeping the same four-stage pipeline — a good teaching point: the *architecture* doesn't change between prototype and production, the *implementation* of each stage does.

## Open notes

- No explicit coverage yet of RAG evaluation frameworks (RAGAS, faithfulness/relevance scoring tools) beyond "evaluation metrics" mentioned in passing — worth a dedicated page if this becomes a recurring client question in engagements.`,
  },
  {
    slug: "vector-databases",
    title: "Vector Databases (ChromaDB, FAISS, Hybrid Search)",
    tags: "genai, rag, vector-database",
    body: `Taught on Day 2 as the storage/retrieval layer under [RAG](/concepts/rag-architecture); the enterprise-scale equivalent is [Azure AI Search](/concepts/azure-ai-search) on Day 4.

## ChromaDB

Lightweight, developer-friendly, embedded or client-server. Used across all of Day 2's labs (single-doc indexing, FAQ Q&A, hybrid search, multi-document RAG) — the default "just get it working" store for the curriculum.

## FAISS

Facebook AI Similarity Search — a library, not a full database (no built-in persistence/metadata layer out of the box the way ChromaDB has). Positioned in the curriculum as the answer to "large datasets" — appropriate to flag that FAISS is more of a low-level index you build infrastructure around, versus ChromaDB's batteries-included approach. Good instructor talking point: this is a build-vs-buy decision learners will face again at every layer of the stack.

## Hybrid search

Fusing keyword-based (typically BM25) and vector/embedding-based search into one ranked result set. Solves a real weakness of pure vector search: exact terms (product SKUs, error codes, proper nouns) often retrieve worse by pure embedding similarity than by keyword match. Day 2 Lab 3 pairs hybrid search with metadata filtering — worth keeping these conceptually separate: hybrid search changes *ranking*, metadata filtering changes the *candidate set* before ranking even happens.

## Where this shows up later

Day 4 reintroduces hybrid search inside [Azure AI Search](/concepts/azure-ai-search) at production scale (500+ documents, RBAC, partitioning) — same concept, different operational concerns (security, scaling) layered on top.

## Open notes

- No pgvector / Postgres-native vector search coverage — worth adding if a client engagement's existing stack is Postgres-centric, since it's an increasingly common ask for corporate engagements that don't want a new database technology.`,
  },
  {
    slug: "langchain",
    title: "LangChain",
    tags: "genai, langchain, agentic-ai",
    body: `Core framework of Day 2, providing the composition layer over LLMs, tools, and [RAG](/concepts/rag-architecture). This is the course's simplest [orchestration](/concepts/orchestration) engine — see that page's throughline table for how it relates to LangGraph, CrewAI, and the OpenAI Agents SDK.

## Core primitives (as taught)

- **Chains** — sequential, router, and transform chains: composable steps, the "pipe LLM calls together" primitive.
- **Agents** — add tool usage, memory, and planning on top of a chain; the model decides which tool to call rather than following a fixed sequence.
- **Tools** — custom tool creation via the \`@tool\` decorator; this is the concrete mechanism behind Day 1's [ReAct pattern](/concepts/prompt-engineering-patterns).
- **Memory** — conversation buffer (raw history), summary (compressed history), vector store memory (semantic recall of past interactions) — three different cost/fidelity trade-offs for "what does the agent remember."
- **Document loaders / text splitters / retrievers / prompt templates** — the concrete building blocks of the [RAG pipeline](/concepts/rag-architecture).

## Step-by-step: how a LangChain RAG chain actually executes

Worth walking through explicitly, since Day 2 moves fast from concept to lab — this is the sequence a learner's code actually runs, tying Chains to the [RAG pipeline](/concepts/rag-architecture) concretely:

1. **Load** — a document loader reads the source file(s) (PDF, HTML, Markdown) into LangChain \`Document\` objects (text + metadata).
2. **Split** — a text splitter (e.g. \`RecursiveCharacterTextSplitter\`) breaks each \`Document\` into chunks, per the [chunking strategy](/concepts/rag-architecture#chunking-strategies) chosen.
3. **Embed** — an embeddings model converts each chunk into a vector.
4. **Store** — chunks + vectors + metadata are written to a [vector store](/concepts/vector-databases) (ChromaDB in Day 2's labs).
5. **Retrieve** — at query time, the query is embedded, the vector store returns the top-k nearest chunks (similarity search, or MMR for diversity, optionally filtered by metadata).
6. **Prompt** — a prompt template inserts the retrieved chunks as context alongside the user's question.
7. **Generate** — the LLM call runs, chain returns the final answer (optionally with source chunks attached for citation).

Steps 1-4 happen once at indexing time; steps 5-7 happen on every query. This split is worth stating explicitly — it's the most common early confusion (learners re-running the full chain, including re-embedding documents, on every question instead of indexing once and querying many times).

## Where this sits relative to LangGraph

LangChain's "Agents" abstraction is intentionally left implicit/simple on Day 2 — Day 3 introduces [LangGraph](/concepts/langgraph) specifically because LangChain agents don't give explicit control over state and branching. Framing: LangChain composes *steps*, LangGraph composes *stateful graphs of steps*. Worth stating this contrast plainly to learners rather than letting it be inferred, since both frameworks are from the same ecosystem and the naming doesn't signal the difference.

## Where this shows up later

Every later day still uses LangChain's document loaders/retrievers as plumbing (e.g. Day 4's Azure AI Search hybrid search lab pairs Azure AI Search with LangChain) even after LangGraph and CrewAI take over orchestration — LangChain doesn't get replaced, it gets demoted from "the orchestrator" to "the RAG utility layer."

## Open notes

- No coverage yet of LCEL (LangChain Expression Language) as its own topic — implicit inside "Chains" — worth splitting out if a cohort asks about the \`|\` pipe syntax specifically, since it's become the dominant way LangChain chains are actually written in current versions.`,
  },
  {
    slug: "langgraph",
    title: "LangGraph",
    tags: "genai, langgraph, agentic-ai",
    body: `Core framework of Day 3 — the stateful, explicit-control-flow layer above [LangChain](/concepts/langchain). This is the course's second [orchestration](/concepts/orchestration) engine; its agent-to-agent communication model is shared state, in contrast to CrewAI/OpenAI Agents SDK's message-handoff model (see orchestration's A2A section).

## Core primitives (as taught)

- **Nodes** — units of work: tasks, tool calls, or entire sub-workflows.
- **Edges** — transitions between nodes, including *conditional* routing based on state (this is what makes it a graph rather than a chain).
- **State management** — an explicit, typed state object that nodes read and write, persisted so workflows can be resumed. The key contrast to draw for learners: this is not chat memory carried over from [LangChain](/concepts/langchain) — it's closer to a reducer pattern (each node returns a state update, not a full replacement).

## Advanced patterns (as taught)

- **Human-in-the-Loop (HITL)** — approval nodes that pause execution pending external (human) input. A control gate, not a durability mechanism.
- **Checkpointing** — persisting state so long-running workflows survive crashes/restarts and can resume. A durability mechanism, not a control gate. (Day 3's instructor notes flag HITL vs checkpointing as a common point of conflation — both "pause" execution but for different reasons.)
- **Parallel execution** — running multiple agents/branches simultaneously rather than sequentially.

## Observability

LangSmith is the paired tool for visualizing workflow execution, logging, and diagnosing latency/token-usage issues — taught here but also reused for [OpenAI Agents SDK](/concepts/openai-agents-sdk) observability on Day 4, i.e. LangSmith is framework-agnostic tooling, not LangGraph-specific.

## Where this contrasts with CrewAI

Day 4 introduces [CrewAI](/concepts/crewai), which solves multi-agent collaboration differently: LangGraph is graph-based and explicit (you define nodes/edges yourself), CrewAI is role/process-based and more implicit (you define roles and let the framework manage delegation). Both can build a "3-agent research pipeline" — the curriculum's real teaching point is that this is a *design philosophy* choice, not a capability gap between the two frameworks.

## Open notes

- No coverage yet of LangGraph's \`Send\` API / map-reduce style fan-out — likely relevant if a corporate engagement's use case involves processing many items in parallel (e.g. batch document review) rather than the single-pipeline examples currently taught.`,
  },
  {
    slug: "crewai",
    title: "CrewAI",
    tags: "genai, crewai, agentic-ai, multi-agent",
    body: `Multi-agent framework taught on Day 4, alongside [Azure AI Search](/concepts/azure-ai-search) and the [OpenAI Agents SDK](/concepts/openai-agents-sdk). This is the course's third [orchestration](/concepts/orchestration) engine; its agent-to-agent communication model is task/message handoff between role-based agents, not shared state (contrast with [LangGraph](/concepts/langgraph)).

## Core primitives (as taught)

- **Role-based agents** — agents are defined by role (researcher, writer, editor, etc.), each with its own goal/backstory framing that shapes its behavior.
- **Task delegation** — hierarchical or sequential processes govern how tasks move between agents.
- **Tools** — custom tool integration (web search, database queries) per agent, same underlying idea as [LangChain tools](/concepts/langchain) but scoped to a role.

## Positioning relative to LangGraph

See the fuller contrast on [LangGraph](/concepts/langgraph): CrewAI abstracts multi-agent coordination behind roles and a process type (sequential/hierarchical), rather than requiring the user to draw the graph explicitly. This trades control for a faster path to "agents that divide labor sensibly" — appropriate framing for learners who will default to whichever framework feels more natural to their background (CrewAI reads more like an org chart, LangGraph reads more like a state machine).

## Where this shows up in assessment

Reused directly as the tech stack for Capstone Option 2 (AI Recruitment Pipeline), paired with LangGraph and the OpenAI Agents SDK — i.e. the capstone expects learners to know when to reach for CrewAI's role abstraction versus LangGraph's explicit graph for different parts of the same system (screening vs scheduling vs evaluation).

## Open notes

- No coverage yet of CrewAI's hierarchical process type in depth (only "sequential and hierarchical processes" named) — worth expanding if a cohort's capstone choice (Option 2) surfaces confusion about manager-agent delegation specifically.`,
  },
  {
    slug: "openai-agents-sdk",
    title: "OpenAI Agents SDK",
    tags: "genai, openai-agents-sdk, agentic-ai",
    body: `Taught on Day 4 alongside [CrewAI](/concepts/crewai) and [Azure AI Search](/concepts/azure-ai-search), as OpenAI's own first-party agent-building framework. This is the course's fourth [orchestration](/concepts/orchestration) engine, with a native "handoffs" primitive for agent-to-agent communication.

## Core primitives (as taught)

- **Agent creation** — tools, memory, and planning, conceptually parallel to [LangChain's agent abstraction](/concepts/langchain) but first-party to the OpenAI ecosystem.
- **Multi-agent systems** — collaboration and task delegation, a third answer (alongside [LangGraph](/concepts/langgraph) and [CrewAI](/concepts/crewai)) to the same underlying problem the curriculum revisits three times across Days 3–4.
- **Observability** — logging/monitoring via LangSmith, reinforcing that LangSmith functions as ecosystem-agnostic tooling rather than being LangChain/LangGraph-exclusive.

## Three-way framework contrast (worth teaching explicitly)

By the end of Day 4, learners have seen three multi-agent answers:

| Framework | Model |
|---|---|
| [LangGraph](/concepts/langgraph) | Explicit graph — you define nodes/edges/state yourself |
| [CrewAI](/concepts/crewai) | Role-based — you define roles/goals, framework handles delegation |
| OpenAI Agents SDK | First-party, tightly integrated with OpenAI's own tool-calling/handoff primitives |

The capstone deliberately assigns each option a different subset so no single cohort has to master all three deeply, but every learner should be able to articulate *why* you'd pick one over another for a given client's constraints (existing OpenAI-only stack → Agents SDK; need for visual/explicit workflow diagrams for stakeholders → LangGraph; fast org-chart-shaped prototyping → CrewAI).

## Where this shows up in assessment

Tech stack for Capstone Option 2 (AI Recruitment Pipeline, candidate evaluation stage) and Capstone Option 3 (Customer Support Automation, multi-agent ticket routing), paired with Azure AI Foundry for the latter's deployment.

## Open notes

- Curriculum doesn't yet distinguish OpenAI Agents SDK's native "handoffs" primitive from LangGraph's edges or CrewAI's delegation explicitly — worth a comparison table if this becomes a recurring client question about vendor lock-in (Agents SDK ties you to OpenAI as the model provider more tightly than the other two).`,
  },
  {
    slug: "azure-ai-search",
    title: "Azure AI Search",
    tags: "genai, azure-ai-search, rag, enterprise",
    body: `Enterprise retrieval layer taught on Day 4 as the production-scale replacement for Day 2's [ChromaDB/FAISS](/concepts/vector-databases).

## Core capabilities (as taught)

- **Indexing** — both structured and unstructured data, versus Day 2's document-only focus.
- **Hybrid search** — same concept as [Day 2's hybrid search](/concepts/vector-databases#hybrid-search) (keyword + vector fusion), now at enterprise document volumes (500+ docs, Lab 1).
- **Security** — RBAC, private endpoints, encryption. This is the axis most likely to be under-taught/under-practiced since it's graded (Assignment 1) but easy to skip under time pressure.
- **Scaling** — partitioning, replicas, query optimization — the operational concerns that don't exist in a ChromaDB prototype.

## Teaching framing

The pipeline architecture doesn't change from [Day 2's RAG](/concepts/rag-architecture) (still Ingestion → Indexing → Retrieval → Generation) — only the indexing/retrieval implementation swaps to a managed, secured, scaled service. This is the cleanest place in the curriculum to make the "prototype vs production" distinction concrete and non-hand-wavy: same four boxes, different implementation of two of them.

## Where this shows up in assessment

Backbone of Capstone Option 1 (Enterprise Knowledge Copilot), paired with [LangChain](/concepts/langchain) — the only capstone option that leans on RAG/retrieval as its primary technical challenge rather than multi-agent orchestration.

## Open notes

- No coverage yet of Azure AI Search's semantic ranker or vector compression (scalar/binary quantization) — worth adding if a corporate engagement's cost-per-query becomes a real constraint, since quantization is the standard lever there.`,
  },
  {
    slug: "engagement-customization-patterns",
    title: "Engagement Customization Patterns (Corporate vs Academic)",
    tags: "engagement, corporate, academic",
    body: `An **engagement** is a specific, customizable delivery of the core template to a client (Corporate) or a college (Academic) — cloned from the template so it can diverge freely (different hours/day, different notes, different day content) without touching the template itself.

## What can vary per engagement

Client/college name, engagement type, start/end dates, hours/day (default 8), free-text notes, and — since every day/topic/subtopic/lab/assignment/quiz belongs to a specific cloned curriculum rather than being shared — any day's content can be independently added, removed, or edited without touching the template.

## Divergence patterns

- **Corporate** — likely trims toward the client's actual stack (e.g. drop [Azure AI Search](/concepts/azure-ai-search) content if the client is AWS-only, swap in client-specific data for labs/assignments), may compress hours/day above 8 to fit a shorter multi-day-but-not-full-week format.
- **Academic** — likely keeps full breadth (all 5 days' topics), but lowers hours/day and spreads across a semester via start/end dates, possibly adding more formative assessment (the template's quizzes are already a good fit for this).

## How to think about a new engagement's divergence

Treat the engagement itself as the source of truth once it exists. Structure any notes about it as a **diff against the template** — what's dropped, added, reordered, or reweighted — not a full re-transcription of unchanged days.`,
  },
  {
    slug: "ai-ml-dl-nlp-genai-taxonomy",
    title: "AI vs ML vs DL vs NLP vs GenAI vs Agentic AI — Foundational Taxonomy",
    tags: "genai, agentic-ai, taxonomy, foundations",
    body: `Taught first on Day 1 — before any GenAI-specific content — as the vocabulary-setting move of the whole course. Rationale: without this up front, learners (and client stakeholders in corporate engagements) use "AI" and "GenAI" interchangeably for the rest of the engagement, which causes real confusion later when scoping what a project actually needs.

## The standard reference diagram

The nested/layered diagram everyone in the industry converges on — worth projecting or whiteboarding live on Day 1:

\`\`\`
AI (any technique that makes machines mimic intelligent behavior)
└─ ML (systems that learn patterns from data instead of explicit rules)
   └─ DL (ML using multi-layer neural networks)
      ├─ NLP (application domain: understanding/generating human language)
      └─ GenAI (DL models — mostly transformers — generating new content: text, image, audio, code)
         └─ Agentic AI (GenAI + orchestration + tools + memory + planning → autonomous, goal-directed behavior)
\`\`\`

Read as nested sets going down the chain (AI ⊃ ML ⊃ DL), with NLP as the application domain deep learning was applied to, GenAI as what happened when transformer-based DL got good enough at NLP (and vision/audio) to generate rather than just classify, and Agentic AI as the newest outer layer: GenAI wrapped in [orchestration](/concepts/orchestration), tools, memory, and planning so it can act toward a goal rather than just respond once.

## Working definitions

| Layer | Scope | Example techniques | Example products |
|---|---|---|---|
| AI | Any machine mimicking intelligent behavior | Rule-based expert systems, search, planning | Chess engines, rule-based chatbots |
| ML | Learns patterns from data | Decision trees, SVMs, regression | Spam filters, credit scoring |
| DL | ML via multi-layer neural nets | CNNs, RNNs, Transformers | Image recognition, speech-to-text |
| NLP | Application domain: language | Tokenization, parsing, NER (see [LLM building blocks](/concepts/llm-building-blocks)) | Classic chatbots, spaCy pipelines |
| GenAI | DL that generates new content | Transformer decoders, diffusion models | ChatGPT, Midjourney, Copilot |
| Agentic AI | GenAI + [orchestration](/concepts/orchestration) + tools/memory/planning | ReAct, LangGraph, CrewAI | Autonomous coding agents, research agents |

## Why this ordering matters pedagogically

Each layer down the chain is a **narrowing of technique, not a replacement** of the layers above — a transformer-based agent is still, technically, an ML system, still AI. Framing Agentic AI as "the newest layer" rather than "a different thing entirely" is what lets the rest of the week land as one continuous story: [Building Blocks of LLMs](/concepts/llm-building-blocks) sits inside the DL/NLP/GenAI overlap, [Prompt Engineering](/concepts/prompt-engineering-patterns) is how you control the GenAI layer, and [Orchestration](/concepts/orchestration) is precisely the mechanism that turns GenAI into Agentic AI.

## Open notes

- Worth adding a short section distinguishing Agentic AI from simple automation/RPA once client engagements start asking "isn't this just a fancier Zapier?" — a common objection in corporate delivery that a purely academic cohort won't raise.`,
  },
  {
    slug: "llm-building-blocks",
    title: "Building Blocks of LLMs (with spaCy 101 as NLP grounding)",
    tags: "genai, llm, nlp, spacy, transformers",
    body: `Taught on Day 1, immediately after the [AI/ML/DL/NLP/GenAI taxonomy](/concepts/ai-ml-dl-nlp-genai-taxonomy). This expands the original "LLM/SLM Architecture Deep Dive" topic (Transformers, Tokenization, Embeddings) with a concrete teaching device: grounding the abstract transformer internals in [spaCy 101](https://spacy.io/usage/spacy-101) — a concrete, runnable classical-NLP pipeline — before learners ever see attention math.

## Why spaCy 101 specifically

spaCy 101 walks through a full classical NLP pipeline (tokenize → tag → parse → recognize entities → vectorize) on real text, with visual output (\`displaCy\`) at every stage. Pedagogically it's a bridge: learners get a concrete, inspectable "what does a machine do to a sentence" mental model using 2010s-era NLP techniques, which is a much softer on-ramp than starting cold with self-attention and positional encoding. The building blocks map directly onto their LLM equivalents — the point isn't that spaCy *is* an LLM, it's that the pipeline stages rhyme.

## spaCy pipeline stage → LLM building block

| spaCy 101 concept | LLM equivalent | Notes |
|---|---|---|
| Tokenization (rule-based, on whitespace/punctuation) | Subword tokenization (BPE, WordPiece, SentencePiece) | LLMs tokenize below the word level specifically to handle rare words/typos/multilingual text without an unbounded vocabulary |
| Word vectors (static, one vector per word type) | Contextual embeddings (dynamic, one vector per token *in context*) | The single biggest conceptual leap — "bank" (river) and "bank" (finance) get the same spaCy vector but different LLM embeddings |
| POS tagging / dependency parsing | Implicitly learned inside self-attention layers | No separate pipeline stage in an LLM — the transformer learns syntactic structure as a side effect of next-token prediction |
| Named Entity Recognition (NER) | Still a real downstream task, now often done zero-shot via prompting instead of a dedicated trained component | Good talking point: LLMs didn't eliminate the *task*, they eliminated the need for a *dedicated pipeline stage* for many such tasks |
| Vector similarity (cosine similarity between word vectors) | Same math, applied to LLM embeddings for retrieval | Directly reused in [RAG](/concepts/rag-architecture) and [vector databases](/concepts/vector-databases) — worth calling this out explicitly since it's the same formula, not a new concept |

## Core transformer building blocks (the original content)

- **Tokenization** — BPE, WordPiece, SentencePiece: subword units, not full words.
- **Embeddings** — how tokens become vectors; contrast static (spaCy-style) vs contextual (transformer-produced) explicitly, per the table above.
- **Transformers** — self-attention (every token attends to every other token, weighted by learned relevance), positional encoding (since attention itself is order-agnostic, position has to be injected separately), and stacked layers.

## Instructional design note

Sequencing spaCy 101 *before* the transformer internals gives learners a working vocabulary (tokenization, vectors, similarity) that the transformer material can then complicate rather than introduce from scratch — reduces the "wall of new terminology" effect that a cold start into self-attention tends to produce.

## Open notes

- No coverage yet of tokenizer failure modes (e.g. why LLMs are bad at counting letters in a word) as a concrete, memorable illustration of what subword tokenization costs — a strong, demo-able hook if Day 1 needs a live "aha" moment.`,
  },
  {
    slug: "orchestration",
    title: "Orchestration & Agent-to-Agent Communication",
    tags: "genai, agentic-ai, orchestration, multi-agent, throughline",
    body: `Introduced conceptually on Day 1 — deliberately before any framework is taught — because **the entire course depends on this concept**. Days 2 through 5 are not four unrelated frameworks; they are four different orchestration engines solving the same underlying problem at increasing levels of abstraction. Naming that on Day 1 is an advance-organizer move: it gives learners a single throughline to hang the rest of the week on.

## What orchestration actually means

A single LLM call is a request-response: one prompt in, one completion out. **Orchestration** is everything that turns a collection of LLM calls, tools, and (optionally) other agents into a coherent workflow toward a goal — deciding *what* runs, *in what order*, *with what shared state*, and *what happens when a step fails or needs another step's output*. It's the layer that sits above prompting and below the business problem.

Three things orchestration has to solve, regardless of framework:

1. **Sequencing / control flow** — what runs next, including conditional branches (if the sentiment is negative, escalate; if the document type is X, use a different retriever).
2. **State sharing** — how does step 3 see what step 1 produced? This is the difference between a stateless pipeline and a stateful workflow.
3. **Failure handling / recovery** — what happens when a step errors, times out, or produces a bad result — retry, fall back, or halt for a human?

## Agent-to-agent (A2A) communication

Once a workflow has more than one *agent* (not just more than one step), orchestration adds a fourth problem: how do agents hand work to each other? In practice this takes a few concrete shapes, all covered later in the course under different names:

- **Shared state** — agents don't message each other directly; they read/write a common state object. This is [LangGraph](/concepts/langgraph)'s model (nodes communicate via the graph's state).
- **Message/task handoff** — one agent produces a structured message or task description that another agent consumes. This is [CrewAI](/concepts/crewai)'s model (task delegation between role-based agents) and the [OpenAI Agents SDK](/concepts/openai-agents-sdk)'s native "handoffs" primitive.
- **Emerging standardized protocols** — worth naming explicitly for an expert audience: Anthropic's **MCP (Model Context Protocol)** standardizes how an agent connects to *tools and context sources* (not agent-to-agent, but adjacent — it's orchestration of the agent↔tool boundary), while Google's **A2A (Agent-to-Agent) protocol** specifically targets agent↔agent communication across vendor/framework boundaries — the difference matters because MCP solves "how does my agent reach a tool" and A2A solves "how do two independently-built agents talk to each other," and conflating them is a live source of confusion in client conversations right now. Full protocol landscape: [agent-interoperability-protocols](/concepts/agent-interoperability-protocols) — flagged for a coming day of the curriculum, not yet assigned a firm slot.

## Real use cases (why this isn't academic)

- **Research pipelines** — web search agent → summarizer agent → report-writer agent, each handing structured output to the next (Day 3 Lab 4).
- **Customer support automation** — ticket-routing agent → specialist agent → resolution, with a human-in-the-loop escalation path (Day 3's Real-World Workflows topic, Capstone Option 3).
- **Recruitment pipelines** — resume-screening agent → interview-scheduling agent → evaluation agent, each a different role with a different tool (Capstone Option 2).
- **Enterprise knowledge copilots** — orchestration between a retrieval layer and a generation layer, with access-control decisions (Day 4, Capstone Option 1).

## The throughline across the course

| Day | Orchestration engine | Abstraction level |
|---|---|---|
| 1 | (concept only — no framework yet) | Vocabulary and mental model |
| 2 | [LangChain](/concepts/langchain) chains/agents | Simplest — mostly linear, some tool-calling |
| 3 | [LangGraph](/concepts/langgraph) | Explicit — you define the graph, state, and edges yourself |
| 4 | [CrewAI](/concepts/crewai) / [OpenAI Agents SDK](/concepts/openai-agents-sdk) | Higher-level — roles and handoffs, less manual wiring |
| 5 | Capstone | Applied — learner chooses the right engine(s) for the chosen project |

## Instructional design notes

**Why introduce this on Day 1, with no hands-on lab yet.** There's a real gap between naming orchestration conceptually on Day 1 and the first hands-on practice (LangChain agents, Day 2) — that's intentional, not an oversight: Day 1's job is to make the *name and shape* of the problem familiar so that when Day 2's chains, Day 3's graphs, and Day 4's crews show up, learners recognize them as answers to a question they already have, rather than as three separate tools to memorize independently. Worth being explicit with learners that Day 1 is priming, not yet practicing.

**Likely misconception to preempt early.** Learners will default to thinking "orchestration = LangGraph" specifically, because it's the first framework where orchestration is the *explicit* subject rather than a side effect of using chains or crews. Naming orchestration on Day 1, before any framework, is exactly the move that prevents this — revisit the point explicitly when LangGraph is introduced on Day 3 ("this is the second orchestration engine you've used, not the first").

## Open notes

- Worth a dedicated deep-dive page on MCP vs A2A protocol specifics (message formats, discovery mechanisms) if a corporate engagement asks about cross-vendor agent interoperability specifically — currently only named here at a conceptual level.`,
  },
  {
    slug: "hallucination-mitigation",
    title: "Reducing Hallucination via Personalization / Custom Instructions",
    tags: "genai, prompt-engineering, hallucination, personalization",
    body: `Taught as part of Day 1's Complete Prompt Engineering topic — a persistent-instructions technique, distinct from per-prompt patterns like negative/constraint prompting. Core idea: giving an LLM standing notes about you, your context, and your evidentiary standards *once*, at the account/settings level, reduces hallucination across every future conversation, rather than re-stating anti-hallucination instructions in every prompt.

## The mechanism

Every major LLM product now has a settings-level place to store persistent instructions the model reads on every turn without you retyping them:

| Product | Where | What it's called |
|---|---|---|
| ChatGPT | Settings → Personalization | Custom Instructions, plus the separate Memory feature (facts the model saves from conversations over time) |
| Claude | Settings → Profile, or per-Project custom instructions | Custom instructions / Project instructions |
| Gemini | Settings → Personalization | "Saved info" |

Placing accuracy/honesty rules here (not just "answer helpfully") means every future response is generated under those constraints by default — this is the practical difference between a one-off prompt trick and an actual hallucination-reduction *habit*.

## Concrete instructions worth putting in the notes

- Break complex questions into logical steps before answering, rather than pattern-matching to a plausible-sounding answer.
- Explicitly say "I don't know" or "I'm not certain" rather than guessing.
- Distinguish, in the response itself, between what's verified/certain, what's inferred, and what's speculation.
- Never fabricate citations, statistics, or examples — if a source can't be verified, say so instead of inventing one.
- Ask a clarifying question instead of silently filling a gap with an assumption.
- Put these instructions at the *start* of the custom-instructions field — earlier instructions tend to carry more weight in practice than ones appended at the end.

## Why this matters more for an expert/instructor audience specifically

Generic "be accurate" instructions are weak because they don't change what the model actually does differently. The instructions above are specific enough to change *behavior* (state uncertainty, ask instead of assume, flag inference vs fact) — worth teaching this distinction explicitly, since learners' first instinct is usually to write a vague instruction ("don't hallucinate") that doesn't meaningfully constrain generation.

## Where this connects elsewhere in the curriculum

- [RAG's faithfulness metric](/concepts/rag-architecture#the-core-misconception-to-preempt) is the retrieval-side answer to the same problem (ground the model in retrieved context); personalization/custom instructions is the settings-side answer (constrain how the model behaves when *no* retrieved context is available). Worth teaching both together as complementary, not competing, techniques.
- Negative/constraint prompting is the per-prompt version of the same idea — custom instructions is what you get when you promote a constraint from "something I type every time" to "something that's always on."

## Instructional design note

**Live demo opportunity.** This is a strong candidate for a live before/after demo on Day 1: ask the same speculative or obscure question with and without accuracy-focused custom instructions set, and let learners see the difference directly rather than taking the claim on faith.

## Open notes

- No coverage yet of provider-specific limits (e.g. how much text fits in ChatGPT's custom instructions field, whether Claude Project instructions apply project-wide or per-conversation) — worth confirming current limits before live-demoing, since these change without much notice.`,
  },
  {
    slug: "ai-app-builders",
    title: "AI App Builders — Lovable, Replit Agent, Bolt.new, Emergent",
    tags: "genai, agentic-ai, vibe-coding, hands-on",
    body: `Backbone of Day 1's Hands-On Exercise — four projects, one tool each, taught in this order: **Lovable → Replit (Agent) → Bolt.new → Emergent**. All four take a natural-language prompt and produce a working, deployed full-stack app; the pedagogical point is *not* the apps themselves, it's giving learners a hands-on, side-by-side feel for how differently four tools built on the same underlying idea (LLM + code execution + agentic loop) interpret, hold, and act on **context and prompts** — directly reinforcing Day 1's Prompt Engineering and Orchestration topics rather than sitting apart from them.

## The four tools

### 1. Lovable

Chat-first "vibe coding" platform — describe the app in the chat interface, Lovable generates a first version (React + Vite frontend, Supabase backend by default), then you iterate with follow-up prompts. Best first stop because the loop is the most linear and chat-centric — closest to "just prompting," so it isolates the prompt-quality variable before other tools add more moving parts.

### 2. Replit Agent

Runs inside Replit's cloud IDE. Internally uses a **multi-agent architecture** (a manager agent, editor agents for specific coding tasks, a verifier agent) rather than one model doing everything — directly reifies Day 1's [Orchestration](/concepts/orchestration) concept, since learners can watch role-specialized agents hand work to each other in a tool they're using, not just read about it. Maintains context across sessions via checkpointing, and notably invokes tools by *generating restricted code* rather than standard function-calling — a concrete, visible example of a design choice trading generality for reliability.

### 3. Bolt.new

Browser-based, built on StackBlitz's WebContainers — gives the AI agent full control of an in-browser filesystem, terminal, and Node server (not just code suggestions). Live preview updates as code generates. Good third stop because it makes the *execution environment* itself visible and inspectable (open the terminal, watch commands run) in a way Lovable's more abstracted chat interface doesn't.

### 4. Emergent

Self-described "agentic vibe coding platform" — explicitly multiple specialized agents (planner, coder, designer, tester, deployer) coordinating on one prompt, positioned as a step beyond one-shot code generation. Deliberately last: by this point learners have seen a linear chat tool (Lovable), an explicit multi-agent architecture inside a familiar IDE (Replit), and full environment control (Bolt.new) — Emergent's fully agentic pipeline is now legible as "all three ideas combined" rather than a fourth unrelated tool.

## What the exercise is actually teaching

Same or similar prompt across all four tools, then compare: what did each tool ask for clarification on, what did it assume, how did a follow-up prompt change previously-generated code, did earlier context survive later prompts or get silently dropped? This is Prompt Engineering and Orchestration made tangible — learners feel the difference between a tool that treats each prompt mostly in isolation versus one that maintains and reasons over accumulated context, which is exactly the distinction [Day 3's LangGraph state management](/concepts/langgraph) and [Day 4's multi-agent frameworks](/concepts/crewai) will formalize later in the week.

## Instructional design notes

**Sequencing rationale.** The order (Lovable → Replit → Bolt.new → Emergent) is a deliberate complexity ramp in *architectural transparency*, not difficulty of the tool itself: chat-only → visible multi-agent roles → visible execution environment → fully agentic pipeline. Reordering this would weaken the throughline back to Orchestration.

**Likely misconception to preempt.** Learners will initially judge these tools purely on "which app came out best," missing the actual lesson. Frame the exercise explicitly, before starting: "you're not being graded on the app, you're observing how each tool handles context" — otherwise the hands-on energy goes entirely into output polish rather than the prompt/context observation the exercise is designed to produce.

**Practical note.** All four require live accounts and (for at least Replit and Emergent) consume credits/usage quota — confirm access is provisioned before the exercise starts, same operational risk flagged for Day 4's cloud tooling.

## Open notes

- Tool landscape here moves fast — re-verify each platform's current default stack/behavior each time this exercise is delivered, since all four are venture-backed products iterating quickly (Lovable's default backend, Replit's agent architecture, etc. are all as of mid-2026 and may have changed by the next cohort).`,
  },
  {
    slug: "agentic-ai-frameworks-landscape",
    title: "Agentic AI Frameworks — Landscape Overview",
    tags: "genai, agentic-ai, frameworks, landscape, unplaced",
    body: `A survey page, distinct from the individual deep-dive pages already in this library — this is "what exists and how it's positioned," not "how to use it." **Placement not yet finalized** — not currently linked from a specific day's topic list, only referenced from [Orchestration](/concepts/orchestration) and the individual framework pages. Most natural fit is as an orientation page before Day 3 or Day 4, since those days each teach one framework in depth and learners benefit from seeing where their framework sits in the wider field first.

## The frameworks

| Framework | Vendor | Model | Best for |
|---|---|---|---|
| [LangGraph](/concepts/langgraph) | LangChain | Explicit graph — nodes/edges/state you define | Complex stateful workflows, production observability *(taught: Day 3)* |
| [CrewAI](/concepts/crewai) | CrewAI Inc. | Role-based — agents defined by role, framework handles delegation | Multi-agent teams, fast time-to-deployment *(taught: Day 4)* |
| [OpenAI Agents SDK](/concepts/openai-agents-sdk) | OpenAI | First-party, native handoffs | OpenAI-native production agents *(taught: Day 4)* |
| Microsoft Agent Framework | Microsoft | Unified successor to AutoGen (conversational multi-agent) + Semantic Kernel (enterprise copilots), announced Oct 2025 — adds graph-based workflows, session state, middleware, telemetry | Enterprise copilots embedded in Azure/M365, compliance-heavy environments |
| Claude Agent SDK | Anthropic | Vendor-native, gained major traction in 2026 | Anthropic-native agents; underlies [Claude Code](/concepts/ai-sdlc-and-pair-programming) |
| Google ADK (Agent Development Kit) | Google | Open-source, Python/Java/Go/TypeScript, framework-agnostic on models but optimized for Gemini | Treats agent dev like software engineering — modular, built-in eval/guardrail tooling |
| Amazon Bedrock Agents / AgentCore / Strands Agents | AWS | Managed-service — agents are *configured*, not hand-coded; guardrails and multi-agent orchestration built into the platform | Teams wanting a managed platform over a hand-rolled framework |
| LlamaIndex (Workflows/Agents) | LlamaIndex | Retrieval-first | Agents whose core job is retrieval — knowledge bases, document analysis, research synthesis |
| Smaller/emerging | Various | — | Pydantic AI, Mastra, Vercel AI SDK, Mirascope — worth knowing exist, not yet core-curriculum depth |

This course teaches three in depth (LangGraph, CrewAI, OpenAI Agents SDK) — see [orchestration's throughline table](/concepts/orchestration#the-throughline-across-the-course) for how they relate to each other. The rest of this table exists so learners (many of whom advise clients on tool choice) know the wider field isn't limited to the three hands-on frameworks.

## Real-world agentic AI products (not frameworks — worth as case studies)

Frameworks are what you build agents *with*; it's worth contrasting against shipped consumer/enterprise products built *on* agentic AI, as a reminder that the tooling taught this week is infrastructure, not the end product a user sees.

### Rabbit R1 — often cited as "the first mainstream agentic AI product"

Physical AI hardware device (Rabbit Inc., announced CES 2024), built around a "Large Action Model" (LAM) — the pitch was an AI that *acts* on services on the user's behalf (book travel, order food, fill a cart) rather than just answering questions, i.e. agentic AI as a consumer hardware product rather than a developer framework. **Worth teaching as a cautionary case study, not just a hype example**: it sold ~100,000 units but faced mass returns, and as of 2026 the company is reportedly struggling — a concrete, memorable illustration that "agentic" capability alone doesn't guarantee product-market fit, and that the gap between demo and reliable real-world execution (the same gap Day 5's capstone rubric grades on: RAG/Agent Performance, 25%) is exactly what sank it. Good discussion prompt for the capstone day: what would it have taken to make R1's LAM concept actually reliable?

## Instructional design notes

**Why a landscape page separate from the hands-on framework pages.** Learners who only see LangGraph/CrewAI/OpenAI Agents SDK in depth can walk away assuming those are the only three options — a real risk in corporate engagements where a client's existing stack is Azure/M365 (Microsoft Agent Framework) or AWS (Bedrock Agents). This page exists so the three hands-on frameworks are taught as *representative*, not *exhaustive*.

**Rabbit R1 as a discussion anchor, not a lab.** No hands-on lab is proposed for R1 — it's hardware, not a framework learners can build with in a training room. Its value is purely as a case study to open or close the [Agentic AI](/concepts/ai-ml-dl-nlp-genai-taxonomy) framing established on Day 1.

## Open notes

- **Placement not yet finalized** — confirm whether this becomes a short Day 3 or Day 4 opener, or stays a reference-only page learners are pointed to rather than a scheduled topic.
- Google ADK and Bedrock Agents/AgentCore/Strands details above are lighter than the three core frameworks — expand if either becomes relevant to a specific corporate engagement's existing cloud stack.`,
  },
  {
    slug: "agent-interoperability-protocols",
    title: "Agent Interoperability Protocols — MCP, A2A, ANP, UCP, AP2",
    tags: "genai, agentic-ai, mcp, a2a, protocols, unplaced",
    body: `Expands the brief MCP/A2A mention in [Orchestration](/concepts/orchestration#agent-to-agent-a2a-communication) into a full page. **Flagged for a coming day of the curriculum, not yet assigned** — candidate: Day 4, alongside CrewAI/OpenAI Agents SDK, since that's where multi-agent deployment concerns already live. As of 2026, four protocols have real industry adoption, each solving a different layer of the "agents need to talk to something outside themselves" problem.

## The protocols

| Protocol | Solves | Backed by | Status (2026) |
|---|---|---|---|
| **MCP** (Model Context Protocol) | Agent ↔ tool/context-source connection — how an agent reaches a database, API, or file system through one standard interface instead of a custom integration per tool | Anthropic | Widely adopted; the one most likely to already be familiar to learners |
| **A2A** (Agent-to-Agent Protocol) | Agent ↔ agent communication across vendor/framework boundaries — how a LangGraph agent talks to a CrewAI agent built by someone else | Google, now under the Linux Foundation | Widely adopted; **absorbed ACP (Agent Communication Protocol) in August 2025** — ACP is no longer a separate protocol, its repo is archived |
| **ANP** (Agent Network Protocol) | Decentralized agent discovery/collaboration over the open internet — uses W3C DIDs (decentralized identifiers) and JSON-LD for agent marketplaces spanning organizations | Open/community | Best fit for inter-company agent discovery, not typical enterprise-internal use |
| **UCP** (Unified Commerce Protocol) | Commerce-layer transactions between agents (an agent completing a purchase on another party's behalf) | Industry consortium | Emerging — relevant once agents handle real transactions, not just information retrieval |
| **AP2** (Agent Payment Protocol) | Payment-specific complement to MCP at the commerce layer | Industry consortium | Emerging, narrower scope than UCP |

A realistic 2026 enterprise agent stack layers these rather than picking one: **MCP** for tool access, **A2A** for cross-vendor agent coordination, **UCP/AP2** only if the system handles commerce/payments.

## Why MCP and A2A specifically matter for this course

- **MCP** is the protocol version of something already taught: [LangChain's \`@tool\` decorator](/concepts/langchain) and every framework's tool-calling are each a *framework-specific* way of connecting an agent to a tool. MCP standardizes that connection so the same tool integration works across frameworks — worth naming explicitly as "the thing that makes Day 2-4's tool integrations portable" rather than a wholly new concept.
- **A2A** is the protocol version of [orchestration's agent-to-agent communication](/concepts/orchestration#agent-to-agent-a2a-communication) — where [LangGraph's shared state](/concepts/langgraph) and [CrewAI's task handoff](/concepts/crewai) are each framework-*internal* communication models, A2A is what lets agents built in *different* frameworks talk to each other. This is the practical answer to "what if our CrewAI agent needs to hand off to a client's existing LangGraph system" — a real corporate-engagement question.

## Instructional design notes

**Sequencing rationale for whichever day this lands on.** Teach MCP and A2A only after learners have built with at least one framework's *native* tool-calling and *native* multi-agent handoff ([LangGraph](/concepts/langgraph) state or [CrewAI](/concepts/crewai) delegation) — otherwise the protocols land as abstract standards with nothing concrete to contrast against. The natural moment is right after Day 4's CrewAI/OpenAI Agents SDK labs, framed as "here's how this would work across frameworks, not just within one."

**Likely misconception to preempt.** Learners will conflate MCP and A2A because both get described as "agent protocols" in casual conversation — the load-bearing distinction is *what* is being connected (tool vs another agent), not how sophisticated the protocol is. The table above exists specifically to keep that distinction visible.

## Open notes

- **Day placement not yet finalized** — "coming days" content; needs a decision on whether this becomes part of Day 4's existing topic list or a new addition elsewhere in the 40hr structure.
- ACP's merge into A2A (Aug 2025) is recent enough that some external material still describes ACP as a live, separate protocol — worth a callout if learners bring in outdated blog posts/course material referencing it.`,
  },
  {
    slug: "choosing-an-llm",
    title: "How to Choose an LLM",
    tags: "genai, model-selection",
    body: `Expands Day 1's "Model Selection & Optimization" topic (originally scoped to latency/cost/accuracy and sampling parameters) into a standalone decision framework — both "choose an LLM for *this specific* product requirement" and "how to think about it in general."

## The general framework

Model selection is a constrained optimization, not a leaderboard lookup — "best model" is meaningless without the constraints. Work through these axes in order, since later ones are often irrelevant if an earlier one already eliminates most candidates:

1. **Hosting/deployment constraint** — does the client require on-prem or VPC-only deployment (rules out API-only models, forces open-weight models run locally), or is a hosted API acceptable? This single constraint eliminates more candidates than any capability comparison, and is worth asking *first* in a corporate engagement rather than last.
2. **Task capability fit** — does the task need strong reasoning (complex multi-step agentic work), strong instruction-following (structured output, tool calling), long-context handling (large document analysis), multimodality (image/audio input), or is it a narrow, high-volume task a smaller/cheaper model handles fine? Matching capability to task avoids the common over-provisioning mistake of defaulting to the largest available model for every task in a pipeline.
3. **Latency requirement** — real-time/conversational (chatbots, voice) needs low time-to-first-token; batch/async workloads (report generation, offline analysis) can tolerate slower, potentially cheaper models.
4. **Cost at expected volume** — per-token cost multiplied by expected request volume, not per-token cost in isolation; a cheaper-per-token model called 10x more often (e.g. via an agentic loop with many tool calls) can cost more in aggregate than a pricier model called once.
5. **Context window** — does the task's input (RAG-retrieved chunks + conversation history + system prompt + tool schemas) fit comfortably, with margin, in the model's context window?
6. **Fine-tuning/customization support** — does the vendor support fine-tuning or distillation if the task needs domain-specific behavior beyond what prompting achieves?
7. **Licensing/compliance** — data residency, training-data usage terms, and whether the vendor's terms are compatible with the client's industry (healthcare, finance, government) regulatory requirements.

## LLM vs SLM (revisited from Day 1)

Day 1's taxonomy introduces LLM vs SLM at the definitional level; this page is where the *decision* actually gets made. SLMs (Small Language Models) win when: the task is narrow and well-specified, latency/cost at volume dominates the decision, or on-device/edge deployment is required. LLMs win when: the task requires broad reasoning, the task specification itself is loosely defined (the model needs to fill more gaps), or volume is low enough that per-token cost doesn't dominate.

## Practical selection process for a given product requirement

1. Write down the constraint from step 1 above (hosting) — it's usually non-negotiable and should filter the candidate list before anything else.
2. Shortlist 2-3 models that clear the hosting and capability bar.
3. Build a small, representative eval set from the *actual* task (not a generic benchmark) — this is the same rubric-based evaluation skill taught in [prompt engineering's evaluation section](/concepts/prompt-engineering-patterns).
4. Run the shortlist against the eval set, compare cost/latency/quality together, not quality alone.
5. Re-check the decision periodically — model pricing and capability both shift fast enough that a selection made 6 months into a long engagement is worth revisiting, not treated as permanent.

## Instructional design notes

**Why teach a framework instead of a current model comparison table.** Any specific model ranking taught in class is stale within months — the durable skill is the *decision process* (constraints first, then capability, then cost), which is why this page is a framework rather than a "GPT vs Claude vs Gemini vs Llama" comparison table. If a live comparison is wanted for a specific cohort, build it fresh at delivery time rather than storing it here as if it were stable reference material.

**Where this connects.** Directly extends Day 1's Model Selection & Optimization topic; the hosting/deployment axis (step 1) is also the first fork in [choosing an agentic AI framework](/concepts/agentic-ai-frameworks-landscape) (e.g. AWS Bedrock Agents vs a hand-rolled framework often follows the same hosting constraint).

## Open notes

- No coverage yet of evaluating models specifically for agentic/tool-calling reliability (as opposed to general chat quality) — worth adding given the course's heavy agentic-framework content, since tool-calling reliability varies more between models than general reasoning quality does.`,
  },
  {
    slug: "ai-sdlc-and-pair-programming",
    title: "Optimizing the AI-Augmented SDLC & AI Pair Programming Tools",
    tags: "genai, agentic-ai, sdlc, pair-programming, devtools, major-topic, unplaced",
    body: `**"This is the entire requirement for this 40 hours curriculum"** — the largest single addition to this reference library, covering how AI tooling touches every stage of the software development lifecycle, not just code generation. See the open note below on day placement — this page's scope likely exceeds what fits as a subtopic of one existing day.

## The AI-augmented SDLC, stage by stage

| SDLC stage | What AI tooling actually does here | Where it connects in this course |
|---|---|---|
| **Architecture** | AI-assisted system design — generating/critiquing architecture diagrams, drafting ADRs (Architecture Decision Records), surfacing trade-offs from a plain-language description of requirements. Google Antigravity's "Manager View" and multi-agent planning is the clearest current example of an agent doing architecture-level planning before any code is written. | Day 5's capstone grades a "Design" phase (personas, use cases, architecture diagram) — this is the AI-assisted version of that step |
| **Code** | The core "AI pair programming" function — inline completion, full-file/multi-file generation, refactors driven by natural-language instruction. See the tool comparison below. | Directly extends [prompt engineering](/concepts/prompt-engineering-patterns) and structured output prompting into a coding-specific context |
| **Testing** | AI-generated test cases from code or from a spec, AI agents that run and interpret test results as part of an agentic loop (write code → run tests → fix failures → repeat) rather than a human doing that loop manually. | Same self-correcting loop pattern as [Self-Reflection](/concepts/prompt-engineering-patterns) and Day 1 Lab 3's self-reflecting code review agent |
| **Audit log** | Recording what an AI agent actually did — which files it touched, which commands it ran, which decisions it made autonomously vs escalated — necessary for compliance in regulated corporate engagements, and for debugging when an agent goes wrong. | Ties to Day 4's RBAC/security coverage for the same reason: enterprise adoption requires accountability, not just capability |
| **Guardrails** | Constraining what an agent is *allowed* to do autonomously — permission scopes (read-only vs write access), approval gates before destructive actions, sandboxing. | This is [Human-in-the-Loop](/concepts/langgraph), applied specifically to coding agents rather than the generic workflows Day 3 teaches it with |
| **Observability** | Tracing what an agent did and why — which files it read, which tool calls it made, token/cost per task — the coding-agent-specific version of LangSmith |
| **Deployment / CI-CD** | Agents integrated directly into CI/CD pipelines — automated PR review, agent-driven deployment steps, agents that respond to CI failures. Augment Code shipping with GitHub Actions integration for automated PR review is a concrete current example. | Extends Day 4's CI/CD coverage (GitHub Actions, Docker) from "deploy a RAG app" to "let an agent participate in deployment" |

## The tool landscape

The IDE/agent layer where most of this actually happens day-to-day for a developer:

| Tool | Vendor | Where it runs | Distinguishing characteristic |
|---|---|---|---|
| **GitHub Copilot** | GitHub/Microsoft | VS Code extension (and other IDEs) | The incumbent — inline completion plus an agent mode; broadest IDE/ecosystem integration |
| **Cursor** | Anysphere | Standalone VS Code fork | Deep codebase-aware chat/edit built directly into a familiar VS Code-like editor |
| **Windsurf** | Codeium | Standalone VS Code fork | Similar positioning to Cursor — "agentic" multi-step edits with more autonomous flow ("Cascade") |
| **Augment Code** | Augment | VS Code extension, also Zed/JetBrains/Neovim/Emacs via Agent Client Protocol | Context Engine indexes up to 500,000 files *by structure*, sends only the relevant code slice per task rather than re-sending whole files — built for large, complex codebases; ships with GitHub Actions integration for automated PR review; SOC 2 Type II / ISO 42001 certified for enterprise use |
| **Google Antigravity (2.0)** | Google | Standalone desktop app (not a VS Code fork) | Agent-first, not completion-first — the "Manager View" dispatches up to 5 parallel agents across workspaces that plan architecture, write code, spin up a browser to test live, and deploy; powered by Gemini 3.5 Flash |
| **Claude Code** | Anthropic | Terminal / IDE extension | Agentic pair programmer built on the Claude Agent SDK |

**Important distinction to teach explicitly: Claude Code vs Claude Cowork.** These are easy to conflate because both are Anthropic products with overlapping branding, but they solve different problems:
- **Claude Code** — the developer-facing coding agent, the one that belongs in the table above.
- **Claude Cowork** — a *non-technical-user* product for automating multistep knowledge work (scheduling, file/folder organization, business operations, content creation) — Anthropic reports over 90% of Cowork usage is *not* software development. Now available on web/mobile with cloud-based sessions that persist across devices.

Teaching both together is useful precisely *because* they're easy to confuse — it reinforces the broader point that "agentic AI" is not synonymous with "coding agent"; coding is one application among many.

## Claude Skills / SKILL.md — the extension mechanism

Agent Skills are modular capability packages: a directory containing a \`SKILL.md\` file (frontmatter + instructions, plus optional bundled scripts/templates) that an agent loads automatically when relevant to the task at hand. The key mechanism worth teaching is **progressive disclosure**: the agent reads only the frontmatter (name + description) of every installed skill up front, and loads the full instructions for a specific skill only when it decides that skill is relevant to the current task — meaning the number of skills an agent has access to is effectively unbounded without bloating every prompt's context window. This is the same context-management concern taught throughout the week (chunk size in [RAG](/concepts/rag-architecture), state design in [LangGraph](/concepts/langgraph)) applied to *tool/capability* scaling rather than *document* scaling.

## Recent advancements worth flagging live (re-verify each delivery — this space moves monthly)

- **Multi-agent, parallel dispatch inside the IDE** — Google Antigravity's Manager View (up to 5 parallel agents) is the clearest example; expect more tools to add this pattern.
- **Agent Client Protocol** — an emerging standard (used by Augment Code to reach Zed/JetBrains/Neovim/Emacs from one agent backend) — the coding-tool-specific cousin of the broader [agent interoperability protocols](/concepts/agent-interoperability-protocols) (MCP/A2A) taught elsewhere.
- **Enterprise certification as a selection criterion** — Augment Code's SOC 2/ISO 42001 certification signals that compliance posture, not just capability, is now a real purchasing factor for corporate engagements — worth connecting back to [choosing an LLM's licensing/compliance axis](/concepts/choosing-an-llm).

## Instructional design notes

**This topic's scope is bigger than a subtopic.** Architecture, code, testing, audit logging, guardrails, observability, deployment/CI-CD, and a 6-tool IDE landscape is realistically a half-day to full-day topic on its own, not a bullet list inside an existing day. Treating it as a single Day 2 or Day 4 subtopic risks either rushing it or crowding out that day's existing content.

**Suggested framing if delivered as its own block.** Walk the SDLC-stage table top to bottom as the spine, using the tool landscape table as supporting reference material learners can pick from per stage, rather than teaching six tools back-to-back as an undifferentiated list — the stage-by-stage framing is what makes the tool choice meaningful instead of a popularity contest.

**Likely misconception to preempt.** Learners will default to picking one tool and using it for everything. The stronger practice this table is built to teach is: different SDLC stages often warrant different tools (e.g. Augment Code's context engine for a large legacy codebase's refactor, Antigravity's parallel agents for greenfield architecture exploration) — tool selection is a per-stage decision, following the same "constraints first" logic as [choosing an LLM](/concepts/choosing-an-llm).

## Open notes

- **Day placement unresolved.** Given the stated scope ("the entire requirement for this 40 hours curriculum"), this may warrant restructuring the 5-day template (a new day, or splitting an existing day) rather than being squeezed into Day 2 or Day 4 as currently drafted. Flagging rather than unilaterally restructuring the template — this is a structural curriculum-design call, not a content-detail one.
- This entire landscape (tool feature sets especially) is moving fast enough that specifics here should be re-verified shortly before each delivery, not assumed stable.`,
  },
];
