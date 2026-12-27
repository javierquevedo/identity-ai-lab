# Learning plan — 36 hours, ten flexible sessions

The tutor gives theory, a design question, a hands-on exercise and acceptance criteria. Javier implements protected components. Begin each phase with small tests/evals, then extend them. Estimates are flexible, not deadlines.

| Session | Hours | Exercise and acceptance criteria |
|---|---:|---|
| 1 — LLM fundamentals | 3 | Make a minimal model API call from TypeScript; inspect response, usage and errors; implement a structured response and experiment with a streamed response. Explain request vs conversation state; run a few baseline cases. |
| 2 — Tool calling and loop | 4 | Define a generate_pkce tool using synthetic parameters. Implement dispatch and tool-result round trip manually. Demonstrate a normal answer without tools and a tool-using answer; handle unknown tools, invalid arguments, errors and a bounded loop. |
| 3 — Context and baseline evals | 3 | Add CLI conversation history and basic context policy; create about 15 labeled baseline cases (direct answer, tool use, refusal, failure). Add deterministic checks for tool calls and arguments; distinguish unit tests from behavioral evals. |
| 4 — RAG ingestion | 4 | Fetch a small public RFC corpus, preserve source/section metadata, parse and chunk, create embeddings and store in PostgreSQL/pgvector. Verify repeatable ingestion and document updates without duplicate chunks. |
| 5 — RAG retrieval | 4 | Implement query embeddings and top-k similarity search, assemble cited context, and integrate retrieval as a tool. Measure Recall@K with known relevant chunks; demonstrate abstention when sources are insufficient. |
| 6 — Evaluation system | 4 | Implement own runner, deterministic scorers, rubric-based LLM judge and human calibration. Expand toward 50 examples; split development and held-out cases. Store model/prompt/config version, traces, outcomes, costs and failure categories; repeat stochastic cases. |
| 7 — Experiments | 4 | Compare no-RAG vs baseline RAG vs an improved retrieval strategy on the same held-out cases. Test chunk sizes, hybrid retrieval, reranking and model choices one variable at a time; compare quality, latency and cost. No invented measurements. |
| 8 — Observability and UI | 3 | Instrument LLM/tool/retrieval events, step count, errors, token use and latency; redact sensitive content. Delegate a simple chat UI/dashboard if useful. Show a trace and measured eval results. |
| 9 — MCP and security | 4 | Expose or consume a small sandbox tool via MCP, understand transport and tool discovery. Enforce runtime permissions, test indirect prompt injection, require approval for simulated writes, and verify denial does not execute the action. |
| 10 — Production readiness | 3 | Reproduce evals, integrate bounded checks into CI, compare manual runtime with an optional SDK, document architecture and deployment, and publish only sanitized public material if desired. |

## First exercise — Javier implements
Design a minimal Node.js/TypeScript CLI that sends a user message to a model using Vercel AI SDK Core with the direct Google Gemini provider. Identify the request fields, response shape, usage, errors, and what state is retained by the application. Start with a single request; no UI, tool calls, vector database, agent framework or future modules. Javier chose this integration instead of OpenAI Responses API. Verify free-tier eligibility and available credit before calling a model. Inspect the HTTP exchange and keep the agent loop manual. Provide Javier with documentation links and observable success criteria rather than the implementation.

## Later, optional
Fine-tuning only after establishing eval baselines and identifying failures not better addressed by retrieval, tools or prompts. Explore open-model LoRA, Python, workflow orchestration and multi-agent patterns separately; avoid adding complexity without a measurable use case.
