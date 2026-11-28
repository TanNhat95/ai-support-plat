# AI-support

B2B AI customer-support platform (Echo / Code With Antonio course architecture): embeddable chat + voice widget, RAG knowledge base, Clerk orgs/billing, Convex agent tools (`search` / `escalate` / `resolve`), operator dashboard.

Nền tảng CSKH B2B AI theo kiến trúc khóa Echo (Code With Antonio): widget chat/voice nhúng web, knowledge base RAG, Clerk org/billing, Convex agent + tools, dashboard operator realtime.

## Monorepo

| Path | Role |
| --- | --- |
| `apps/web` | Operator dashboard (Next.js) |
| `apps/widget` | Visitor chat / voice UI (Next.js) |
| `apps/embed` | Vite IIFE embed loader (`window.AISupportWidget`) |
| `packages/backend` | Convex schema, public/private/system APIs, agent + RAG |
| `packages/ui` | Shared shadcn/ui |
| `packages/math` | Tiny demo workspace package |

## Quick start / Chạy local

**Prerequisites:** Node `>= 20`, pnpm `10.x`, accounts for Convex + Clerk (+ Google AI / optional Vapi + AWS).

```bash
cd AI-support
pnpm install
cp .env.example apps/web/.env.local   # điền khóa thật
cp .env.example apps/widget/.env.local
# Set Convex dashboard env: CLERK_*, GOOGLE_GENERATIVE_AI_API_KEY, optional AWS_*
pnpm --filter @workspace/backend dev   # terminal 1 — Convex
pnpm dev                                # terminal 2 — turbo (web :3000, widget :3001)
```

Chi tiết: [`docs/setup.md`](docs/setup.md). Biến môi trường mẫu: [`.env.example`](.env.example).

Embed demo:

```html
<script
  src="http://localhost:3001/widget.js"
  data-organization-id="org_xxx"
></script>
```

API: `window.AISupportWidget.init / show / hide / destroy`.

## Tests / Kiểm thử hồi quy

Chạy **không cần** OpenAI / Clerk / Vapi / AWS keys (mocks + pure helpers):

```bash
pnpm test
```

Hoặc:

```bash
pnpm exec vitest run
```

Phạm vi chính: billing gates (free vs Pro AI), conversation status, contact-session TTL, message decision table, agent prompts/tools (mocked), schema contract, embed/widget/integration snippets, `@workspace/math`.

## Stack

pnpm + Turborepo · Next.js · React 19 · Convex (`@convex-dev/agent`, `@convex-dev/rag`) · Clerk · Vercel AI SDK · Vapi · AWS Secrets Manager · Tailwind / shadcn · Jotai (widget)

## Docs

- [`docs/product-overview.md`](docs/product-overview.md)
- [`docs/architecture.md`](docs/architecture.md)
- [`docs/ai-agent.md`](docs/ai-agent.md)
- [`docs/voice.md`](docs/voice.md)
- [`docs/billing.md`](docs/billing.md)

## License

MIT
