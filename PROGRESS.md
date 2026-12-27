# Progress log

## Current checkpoint

### Session 1 — LLM fundamentals
- Current exercise: interactive conversation and context management. Javier has reasoned about message-array history, keeping instructions separate, and retaining a failed user turn for retry. Implementation has not started yet.
- Completed: single-turn TypeScript CLI using Vercel AI SDK Core with the direct Google Gemini provider and instructions loaded from `src/instructions.txt`.
- Javier implemented the protected LLM request and initial output. Codex set up project scaffolding and, at Javier's explicit request, helped load instructions from file and format usage/latency/finish-reason output.
- Verified locally: `npm run typecheck` passed. A mocked Gemini response verified request prompt and system instructions, output formatting, and token metrics. No live request in these checks.
- Javier ran live Gemini requests: 11 input / 43 output tokens and 657 ms for a one-sentence PKCE question; 15 / 674 and 2628 ms for a 500-word request; repeated first prompt 11 / 43 and 832 ms. Finish reason was `stop`; `reasoningTokens` reported 0. With `maxOutputTokens: 300`, the long request returned 296 output tokens and `finishReason: length`.
- Decisions: use `instructions` with AI SDK 7 (the SDK marks `system` deprecated); use Google AI Studio free-tier Gemini API, direct provider, no Vercel AI Gateway. Do not rely on LLM instructions for authorization; enforce access in trusted runtime/API/MCP layers.
- Unresolved: free-tier quotas vary by project/model; inspect AI Studio rate limits. Conversation retry semantics and policy for truncated turns still need design.
- Next: Javier implements a readline chat loop, then adds a `ModelMessage[]` history and tests multi-turn recall. System instructions remain separate and are sent on each request.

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
