# Progress log

## Current checkpoint

### Session 1 — LLM fundamentals
- Current exercise: structured outputs. Javier defined the Zod classification schema and inferred TypeScript type. Codex exported the schema and added 18 local unit tests. Both `npm test` and `npm run typecheck` passed.
- Interactive chat implemented. Javier built the conversation loop, message history and finish-reason policy. Codex provided readline scaffolding, shared metrics and HTTP error handling.
- Completed: single-turn TypeScript CLI using Vercel AI SDK Core with the direct Google Gemini provider and instructions loaded from `src/instructions.txt`.
- Javier implemented the protected LLM request and initial output. Codex set up project scaffolding and, at Javier's explicit request, helped load instructions from file and format usage/latency/finish-reason output.
- Verified locally: `npm run typecheck` passed. A mocked Gemini response verified request prompt and system instructions, output formatting, and token metrics. No live request in these checks.
- Javier ran live Gemini requests: 11 input / 43 output tokens and 657 ms for a one-sentence PKCE question; 15 / 674 and 2628 ms for a 500-word request; repeated first prompt 11 / 43 and 832 ms. Finish reason was `stop`; `reasoningTokens` reported 0. With `maxOutputTokens: 300`, the long request returned 296 output tokens and `finishReason: length`.
- Decisions: use `instructions` with AI SDK 7 (the SDK marks `system` deprecated); use Google AI Studio free-tier Gemini API, direct provider, no Vercel AI Gateway. Do not rely on LLM instructions for authorization; enforce access in trusted runtime/API/MCP layers.
- Only stop commits a user/assistant pair. Failed and truncated turns are discarded. Retries are manual. Other HTTP errors still propagate.
- Javier observed 78 then 113 input tokens across two greetings and identified quadratic cumulative input growth for fixed-size turns with full history.
- Local mocked sequence 200, 429, 503, 200, 401 confirmed message counts 1, 3, 3, 3, 5 and exit code 1.
- Derive scope from the domain in application code and defer tool selection to the tool-calling exercise. The schema currently strips unknown keys.
- Next: decide whether to reject extra fields, then connect the classifier to Gemini and check classification quality.

## Course plan

Ten flexible sessions, approximately 36 hours total. See `LEARNING_PLAN.md` for full objectives.
1. LLM fundamentals — active
2. Tool calling and bounded manual loop
3. Context policy and baseline evaluations
4. RAG ingestion
5. RAG retrieval
6. Evaluation system
7. Controlled experiments
8. Observability and UI
9. MCP and security
10. Production readiness

## Session entry template
- Date and module:
- Concepts understood / questions outstanding:
- Javier's implementation:
- Delegated work:
- Tests/evals actually run and observed results:
- Architecture decisions and rationale:
- Blockers and next exercise:
