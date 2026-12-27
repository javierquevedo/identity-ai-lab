# Identity AI Lab

A personal, hands-on Applied AI Engineering lab: build, evaluate and operate an identity/security assistant that answers technical questions using public standards, calls tools, and later performs controlled actions in a sandbox.

## Learning goals
Understand LLM APIs, structured outputs, tool calling, manual agent runtime, context/state, retrieval-augmented generation (RAG), evaluation, observability and AI security. Be able to implement and explain core mechanisms without an orchestration framework; compare abstractions only afterward. Fine-tuning and multi-agent systems are optional follow-on topics.

## Target behavior (not implemented yet)
A user asks about PKCE, OAuth token exchange, DPoP or mTLS. The agent can search public RFCs, generate synthetic PKCE parameters, inspect synthetic JWTs, distinguish decoding from cryptographic validation, and cite retrieved sections. Later it can request approval before a simulated configuration change. Every run can be traced and evaluated.

## Intended architecture (evolves with the exercises)
CLI first, later Next.js UI -> manual TypeScript agent runtime -> LLM API; runtime -> validated tool registry -> deterministic tools, retrieval and sandbox APIs. Ingestion -> parsing/chunking -> embeddings -> pgvector -> retrieval/reranking -> source context. Evals and tracing cross all layers.

Suggested public corpus: RFC 6749, 7636, 8693, 8705, 9068, 9449 and 9700. Record document versions and section IDs; check updates and errata. Start with a small subset.

## Cost and security
Start with a small API spend target (roughly EUR 10–20 for the lab, not a guarantee or provider-enforced cap). Verify prices and implement request/step/token limits and usage tracking. No internal company information or real credentials. Use only public documents and synthetic examples.

## Local setup

Use Node.js 22.9+ with npm. Run `npm ci` after cloning and `npm run typecheck` to check TypeScript.
Copy `.env.example` to `.env` and set `GOOGLE_GENERATIVE_AI_API_KEY` locally. Keep the key out of Git and logs.
Check free-tier eligibility in Google AI Studio before running a live request.

Javier implements the first request in `src/index.ts` using Vercel AI SDK Core.
Try `npm run ask -- "Explain PKCE"`.
See LEARNING_PLAN.md and PROGRESS.md. Read AGENTS.md before changing code.
