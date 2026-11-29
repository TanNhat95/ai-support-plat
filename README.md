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

## Deploy / Triển khai

**GitHub:** [TanNhat95/ai-support-plat](https://github.com/TanNhat95/ai-support-plat)

### Vercel — dashboard (`apps/web`)

Create a Vercel project linked to this repo with:

| Setting | Value |
| --- | --- |
| Framework | Next.js |
| Root Directory | `apps/web` |
| Install Command | `cd ../.. && pnpm install` |
| Build Command | `pnpm build` (see `apps/web/vercel.json`) |
| Output | Next.js default (`.next`) |

**Environment variables on Vercel for `apps/web` only:**

| Name | Where to get it |
| --- | --- |
| `NEXT_PUBLIC_CONVEX_URL` | Convex dashboard → deployment URL |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Clerk → API Keys |
| `CLERK_SECRET_KEY` | Clerk → API Keys |
| `NEXT_PUBLIC_APP_URL` | Your Vercel app URL |

Optional Sentry on Vercel: `SENTRY_AUTH_TOKEN`, `NEXT_PUBLIC_SENTRY_DSN`.

Convex backend secrets (`CLERK_JWT_ISSUER_DOMAIN`, webhook secret, LLM keys, AWS_*) stay in the **Convex dashboard**, not Vercel.

### Vercel — widget (`apps/widget`) — second project

| Setting | Value |
| --- | --- |
| Root Directory | `apps/widget` |
| Install / Build | see `apps/widget/vercel.json` |

| Name | Notes |
| --- | --- |
| `NEXT_PUBLIC_CONVEX_URL` | Same Convex URL as web |

### Convex dashboard secrets (not Vercel)

Set via Convex Dashboard → Settings → Environment Variables (or `npx convex env set`):

- `CLERK_JWT_ISSUER_DOMAIN` — Clerk JWT template `convex` Issuer URL
- `CLERK_SECRET_KEY`
- `CLERK_WEBHOOK_SECRET` — webhook signing secret for `subscription.updated` → `https://<deployment>.convex.site/clerk-webhook`
- `GOOGLE_GENERATIVE_AI_API_KEY` and/or `OPENAI_API_KEY`
- Optional voice: `AWS_REGION`, `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`

### Order

1. `npx convex deploy` (from `packages/backend`)
2. Configure Clerk (Organizations + JWT template `convex` + optional Billing webhook)
3. Deploy **web** on Vercel
4. Deploy **widget** on Vercel
5. Build embed with `VITE_WIDGET_URL=<widget-origin>` and point integration snippets at that host

Full detail: [`docs/deployment.md`](docs/deployment.md). Env template: [`.env.example`](.env.example).

Do **not** commit `.env.local` or real secrets.

## License

MIT
