# Derycash Composicao Global Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the first runnable version of the new Derycash composition system with Dashboard, Metas and Relatorios as model screens.

**Architecture:** Backend exposes a reports service and authenticated routes for structured report data plus a PDF download. Frontend adds global composition helpers, a Relatorios route, navigation entry, dashboard/metas layout changes, and API bindings that reuse existing auth headers.

**Tech Stack:** Express, Prisma, TypeScript, Next.js App Router, Tailwind, React server components, Vitest.

---

## Files

- Create backend: `src/services/report-service.ts`
- Create backend: `src/services/report-pdf-service.ts`
- Create backend: `src/services/report-service.test.ts`
- Create backend: `src/routes/report-routes.ts`
- Modify backend: `src/app.ts`
- Modify backend: `package.json`
- Modify frontend: `src/lib/api.ts`
- Modify frontend: `src/components/layout/navigation.ts`
- Modify frontend: `src/components/layout/sidebar.tsx`
- Modify frontend: `src/components/app/metric-card.tsx`
- Modify frontend: `src/components/app/section-card.tsx`
- Create frontend: `src/components/app/action-panel.tsx`
- Create frontend: `src/components/app/metric-grid.tsx`
- Create frontend: `src/components/app/flow-panel.tsx`
- Modify frontend: `src/app/dashboard/page.tsx`
- Modify frontend: `src/app/metas/page.tsx`
- Create frontend: `src/app/relatorios/page.tsx`
- Create frontend: `src/app/relatorios/loading.tsx`

## Tasks

### Task 1: Backend Reports Data

- [ ] Write `report-service.test.ts` with pure aggregation tests for totals, savings rate and goal progress helpers.
- [ ] Run `npm.cmd test -- report-service.test.ts` and verify RED.
- [ ] Implement `report-service.ts` helpers and `getFinancialReport`.
- [ ] Run backend tests and verify GREEN.

### Task 2: Backend Report Routes and PDF

- [ ] Add a PDF renderer that returns a Buffer with a valid `%PDF` header and report sections.
- [ ] Add authenticated report routes in `report-routes.ts`.
- [ ] Register `/api/reports` in `app.ts`.
- [ ] Run backend typecheck and tests.

### Task 3: Frontend API and Navigation

- [ ] Add report response types and `getFinancialReport` to `src/lib/api.ts`.
- [ ] Add `Relatorios` to navigation with grouped sections.
- [ ] Update sidebar rendering for grouped navigation while keeping current style.
- [ ] Run frontend typecheck.

### Task 4: Global Composition Components

- [ ] Add `MetricGrid`, `ActionPanel`, and `FlowPanel`.
- [ ] Slightly extend `MetricCard` and `SectionCard` to support the new density/weight patterns.
- [ ] Run frontend typecheck.

### Task 5: Model Screens

- [ ] Recompose Dashboard around score, forecast, free cash and flow.
- [ ] Recompose Metas around total reserved, goal cards, recommended contribution and contextual actions.
- [ ] Add `/relatorios` with period controls, KPIs, flow/category sections and export button.
- [ ] Add loading state for Relatorios.
- [ ] Run frontend typecheck.

### Task 6: End-to-End Verification

- [ ] Run backend tests and typecheck.
- [ ] Run frontend tests and typecheck.
- [ ] Start backend and frontend locally.
- [ ] Open Dashboard, Metas and Relatorios in the browser.
- [ ] Verify the pages feel coherent and PDF export is reachable.
