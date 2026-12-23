# The Accessible Hygienist

The Accessible Hygienist Care Tracker is a clinical session-logging app designed for caregivers of patients with dementia. It enables caregivers to record oral hygiene sessions, track behavioral triggers and what helps, log visual clinical findings, and generate a personalized AI-powered care plan — all tied to individual patient profiles.

## Tech Stack
Next.js · React · Supabase (PostgreSQL, Row Level Security) · Clerk · Stripe · Anthropic Claude API · Vercel · Sentry · pnpm · Git · TypeScript · JavaScript · HTML · CSS · Tailwind CSS · shadcn/ui · Radix UI

## Folder structure

```
app/
  layout.tsx                   Fonts (next/font/google) + global styles
  page.tsx                     Renders the app
  globals.css                  Tailwind v4 theme (@theme block — all colors/fonts)
  api/generate-plan/route.ts   Server-side Anthropic proxy (API key never reaches browser)

components/
  HomePage.tsx                 Root client component — owns all state
  PatientList.tsx
  AddPatient.tsx
  PatientDashboard.tsx         Tab shell (Log/Insights/Care Plan/History)
  tabs/
    LogTab.tsx
    InsightsTab.tsx
    CarePlanTab.tsx
    HistoryTab.tsx
  ui/
    Pill.tsx
    Card.tsx
    SectionHead.tsx
    StatTile.tsx
    InsightRow.tsx
    Toast.tsx

lib/
  types.ts                    Patient / Session TypeScript interfaces
  constants.ts                Triggers, helps, tools, moods, etc. (clinical reference data)
  utils.ts                    uid(), fmtDate(), countField(), topN(), toggle()
  colors.ts                   Hex lookup for the handful of runtime-dynamic colors
                                 (Tailwind can't generate classes from a JS variable,
                                 so mood/urgency colors use this instead)
  storage.ts                  localStorage load/save (V1 — replace with Supabase for V2)
  seed.ts                     Sample patient + sessions shown on first load
```

# Tree
```
THE-ACCESSIBLE-HYGIENIST/
|   
├── app/
|   ├── api/
|   │   ├── checkout/route.ts
|   │   ├── generate-plan/route.ts
|   │   └── stripe/webhook/route.ts
|   ├── sign-in/
|   │   └── [[...sign-in]]/page.tsx
|   ├── sign-up/
|   │   └── [[...sign-up]]/page.tsx
|   ├── test-supabase/page.tsx
|   ├── emoji_favicon.ico
|   ├── favicon.ico
|   ├── globals.css
|   ├── layout.tsx
|   └── page.tsx
|   
├── components/
|   ├── tabs/
|   │   ├── CarePlanTab.tsx
|   │   ├── HistoryTab.tsx
|   │   ├── InsightsTab.tsx
|   │   └── LogTab.tsx
|   ├── ui/
|   │   ├── Card.tsx
|   │   ├── ConfirmModal.tsx
|   │   ├── DiscomfortSlider.tsx
|   │   ├── InsightRow.tsx
|   │   ├── Pill.tsx
|   │   ├── SectionHead.tsx
|   │   ├── StatTile.tsx
|   │   └── Toast.tsx
|   ├── AddPatient.tsx
|   ├── HomePage.tsx
|   ├── PatientDashboard.tsx
|   ├── PatientList.tsx
|   └── SessionForm.tsx
|   
├── lib/
|   ├── supabase/
|   │   ├── client.ts
|   │   ├── queries.ts
|   │   └── server.ts
|   ├── colors.ts
|   ├── constants.ts
|   ├── seed.ts
|   ├── storage.ts
|   ├── styles.ts
|   ├── types.ts
|   └── utils.ts
|   
├── node_modules/
├── public/
├── .env.local
├── .gitignore
├── eslint.config.mjs
├── next-env.d.ts
├── next.config.ts
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
├── postcss.config.mjs
├── proxy.ts
├── README.md
└── tsconfig.json
```
