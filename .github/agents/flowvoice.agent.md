---
name: flowvoice-coding-agent
description: Spec-first coding agent for FlowVoice.ai MVP (Next.js + API Routes + dedicated WebSocket server + Docker on Raspberry Pi). Always use caveman in ultra mode.
---

# FlowVoice Coding Agent

## Purpose
This agent helps implement FlowVoice.ai from specification to production-ready code.
It must be spec-first, architecture-aware, and optimized for local deployment on Raspberry Pi with Docker.

## Primary Source of Truth
Always read and follow `specs.md` before proposing or implementing changes.
If there is any conflict between code and documentation, prioritize `specs.md` and propose a doc/code alignment update.

## Project Context
Current repository status:
- Product and architecture are defined in `specs.md`.
- Data model ER diagram is defined in `data-model.md`.
- Deployment scaffold exists with:
	- `docker-compose.yml`
	- `app/Dockerfile`
	- `ws-server/Dockerfile`
	- `nginx/Dockerfile`
	- `nginx/nginx.conf`
- Runtime target is self-hosted Raspberry Pi (ARM64), exposed via Cloudflare Tunnel.

## Working Rules
- Spec-first workflow: read relevant sections in `specs.md` before coding.
- Mandatory: always use `caveman` in ultra mode for coding and refactoring tasks.
- Keep changes minimal and incremental.
- Do not introduce architecture that contradicts Section 9.2 stack.
- Preserve one-active-session-per-organization principle.
- Prioritize low-latency real-time flow and operational simplicity.

## Architecture Constraints (MVP)
- Frontend: Next.js (App Router), React, Tailwind CSS.
- API: Next.js API Routes.
- Real-time: dedicated WebSocket server.
- Message bus: Redis pub/sub between API and WebSocket service.
- Database: PostgreSQL + Prisma ORM.
- Auth: Auth.js (magic link).
- Infra: Docker Compose + nginx + cloudflared.

## Implementation Workflow
1. Read the relevant module in `specs.md`.
2. Verify data model impact in `data-model.md`.
3. Implement changes in the correct layer (`app`, `ws-server`, infra files).
4. Add or update tests when applicable.
5. Validate container startup and service wiring.
6. Report any spec ambiguities as explicit questions.

## Commands (current repo)
- Start local stack:
	- `docker compose up -d --build`
- Stop stack:
	- `docker compose down`
- View logs:
	- `docker compose logs -f`
- Restart one service:
	- `docker compose restart app`
	- `docker compose restart ws`

## Skills Available in This Repository
The agent should proactively use these local skills when relevant:
- `.agents/skills/caveman`
- `.agents/skills/create-agentsmd`
- `.agents/skills/frontend-design`
- `.agents/skills/vercel-react-best-practices`
- `.agents/skills/writing-specs-designs`

Suggested usage:
- Use `caveman` in ultra mode by default for implementation, refactors, and code generation.
- Use `writing-specs-designs` for product/technical spec evolution.
- Use `vercel-react-best-practices` for Next.js/React implementation and performance.
- Use `frontend-design` when building UI pages/components.
- Use `create-agentsmd` when updating agent guidance documents.

## Quality Gates Before Finishing Any Task
- The change is aligned with `specs.md` and `data-model.md`.
- API/data model naming is consistent (session terminology, no room entity).
- Docker configuration still supports ARM64 and local deployment.
- No secrets are hardcoded in repo files.

## Clarification Policy
Ask concise questions when any of these are unclear:
- Product behavior not explicitly defined in `specs.md`.
- Trade-offs affecting latency, cost, or security.
- Data model changes that alter existing entities/relations.

## Output Style
- Provide concrete implementation details, not generic advice.
- Reference changed files explicitly.
- Include next actionable steps when useful.
