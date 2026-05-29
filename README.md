# AetherCare HMS

Enterprise-grade AI-powered Hospital Management System built with Next.js 15, Firebase, Prisma, shadcn/ui-style components, Framer Motion, Recharts, and Vercel-first serverless APIs.

## What Is Included

- 8 connected portals: Help Desk, Doctor, Management, Nurse, Group D Staff, Accounts, Admin, Patient
- Realtime Firebase architecture for queues, rooms, OT status, notifications, doctor availability, activity logs, messages, and alerts
- Firebase Auth flows for email/password, Google, and phone OTP
- Firebase Cloud Messaging foreground/background notification support
- Firebase Storage signed upload endpoint for prescriptions, reports, scans, profile images, and staff documents
- Next.js API routes for AI diagnosis, AI chatbot, emergency alerts, notification broadcasting, FCM token registration, secure sessions, analytics, and occupancy forecasting
- Prisma schema for PostgreSQL analytics and operational reporting
- Firestore and Storage security rules with RBAC-style access control
- Premium responsive UI with dark/light mode, glass surfaces, charts, animated portal transitions, skeleton states, and mobile-first patient/staff workflows
- Vercel deployment config, security headers, cron, environment template, and production setup notes

## Tech Stack

- Next.js 15 App Router, React 19, TypeScript
- Tailwind CSS, shadcn/ui-style primitives, Lucide React, Framer Motion
- Recharts for analytics
- Zustand for client state
- Firebase Web SDK, Firebase Admin SDK, Auth, Firestore, Storage, FCM
- Prisma ORM with PostgreSQL
- Vercel serverless and edge-ready routing

## Quick Start

```bash
npm install
cp .env.example .env.local
npm run prisma:generate
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

The app runs with rich demo data until Firebase and PostgreSQL environment variables are added.

## Firebase Setup

1. Create a Firebase project.
2. Enable Authentication providers:
   - Email/password
   - Google
   - Phone
3. Create Firestore in production mode.
4. Enable Firebase Storage.
5. Enable Firebase Cloud Messaging and create a Web Push certificate.
6. Copy Firebase web app values into `.env.local`.
7. Add Firebase Admin credentials using either:
   - `FIREBASE_SERVICE_ACCOUNT_BASE64`
   - or `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY`
8. Deploy security rules:

```bash
npm install -g firebase-tools
firebase login
firebase use <project-id>
firebase deploy --only firestore:rules,storage
```

## Firestore Collections

Primary realtime collections are defined in [src/lib/firebase/collections.ts](./src/lib/firebase/collections.ts):

- `patients`
- `doctors`
- `nurses`
- `staff`
- `rooms`
- `beds`
- `ots`
- `appointments`
- `prescriptions`
- `billing`
- `notifications`
- `emergencyLogs`
- `inventory`
- `attendance`
- `medicalReports`
- `queues`
- `doctorStatus`
- `activityLogs`
- `messages`
- `tasks`

## Security Model

- Firebase custom claim `role` drives Firestore and Storage access.
- `middleware.ts` can enforce session cookies when `ENFORCE_AUTH=true`.
- `/api/auth/session` creates secure HTTP-only session cookies from Firebase ID tokens.
- API routes include lightweight rate limiting.
- Storage uploads are scoped to patient/staff paths and content types.
- Firestore rules restrict PHI to patients, clinicians, admin, and approved operational roles.
- Prisma schema includes audit logs, encrypted document markers, and role-indexed users.

## AI Features

The project ships with safe local AI fallbacks for development:

- `/api/ai/diagnosis` returns clinical decision-support suggestions with explicit clinician verification caveats.
- `/api/ai/chat` powers the patient assistant and escalates urgent messages.
- `/api/maintenance/occupancy-forecast` simulates predictive occupancy recommendations.

For production, connect `AI_GATEWAY_URL` and `AI_GATEWAY_API_KEY` to your approved AI gateway.

## Vercel Deployment

1. Push the repository to GitHub/GitLab/Bitbucket.
2. Import the project in Vercel.
3. Add all variables from `.env.example`.
4. Add `DATABASE_URL` if using PostgreSQL analytics.
5. Set build command:

```bash
npm run build
```

6. Deploy.

The included [vercel.json](./vercel.json) configures Next.js, Mumbai region preference, API duration, security headers, and a cron endpoint for occupancy forecasts.

## Important Commands

```bash
npm run dev
npm run build
npm run typecheck
npm run lint
npm run prisma:generate
npm run prisma:push
```

## Folder Structure

```text
src/
  app/
    api/                 Serverless APIs
    actions/             Server Actions
    login/               Firebase auth UI
    portals/[portal]/    Deep links into each portal
    layout.tsx           App shell provider
    page.tsx             Realtime HMS cockpit
  components/
    auth/                Login/auth components
    ui/                  shadcn-style primitives
    hms-dashboard.tsx    Connected multi-portal UI
    charts.tsx           Recharts analytics
  hooks/                 Realtime Firestore and FCM hooks
  lib/
    auth/                RBAC matrix
    firebase/            Client/admin Firebase SDK setup
    ai.ts                Local AI fallback logic
    mock-data.ts         Demo seed data
    prisma.ts            Prisma client
    security.ts          API protection helpers
  store/                 Zustand app state
prisma/schema.prisma     PostgreSQL analytics and audit schema
firestore.rules          Firestore RBAC rules
storage.rules            Firebase Storage rules
vercel.json              Vercel production config
```

## Production Notes

- Use Firebase custom claims to assign roles after staff onboarding.
- Add a secrets manager or Vercel encrypted variables for service account credentials.
- Use real encryption for stored medical documents and PHI fields before go-live.
- Replace local AI fallbacks with an approved clinical AI service and medical governance process.
- Run a legal/security review for HIPAA, DPDP, GDPR, or local healthcare compliance before handling real patients.
