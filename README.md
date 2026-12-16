# NOVA Renovations

A renovation company website with an operations dashboard for its lead pipeline.

![Next.js](https://img.shields.io/badge/Next.js_16-000000?logo=nextdotjs) ![React](https://img.shields.io/badge/React_19-20232A?logo=react) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white) ![Supabase](https://img.shields.io/badge/Supabase-3FCF8E?logo=supabase&logoColor=white) ![n8n](https://img.shields.io/badge/n8n-EA4B71?logo=n8n&logoColor=white)

> Portfolio project with illustrative content.

## Features
**Visitors:** projects, services, process and a quote request form sent to n8n.

**Operations team:** lead list with search and filters, lead details, status updates, analytics and integration status. Status changes can notify an n8n webhook.

## Architecture
```mermaid
flowchart LR
  W[Website form] --> N[n8n webhook]
  O[Ops dashboard] --> A[API routes] --> S[(Supabase: leads)]
  A -->|status change| N
```

## Tech stack
Next.js 16, React 19, TypeScript, Tailwind CSS 4, shadcn, Supabase, n8n.

## Project structure
```text
app/         website, /ops dashboard, /login, API routes
components/  UI and dashboard components
lib/         Supabase clients, types, integration status
```

## Getting started
```bash
npm install
cp .env.example .env.local
npm run dev
```
Requires an existing Supabase `leads` table; its SQL is not included.

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Project URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Browser-safe key |
| `SUPABASE_SERVICE_ROLE_KEY` | Server only |
| `OPS_DASHBOARD_PASSWORD` | Dashboard access code |
| `NEXT_PUBLIC_N8N_WEBHOOK_URL` | Quote form webhook |
| `N8N_LEAD_STATUS_WEBHOOK_URL` | Status change webhook |
| `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` | Optional, shown in integration status |

## Scripts and deployment
`npm run dev`, `build`, `start`. No automated tests.

## Known limitations
- **Not production ready:** dashboard and API access control needs hardening before real customer data is stored
- The database schema and n8n workflow are not included

## Author
**Omar Saro**, AI automation and full-stack developer, Egypt. [GitHub](https://github.com/omarsaro-dev)
