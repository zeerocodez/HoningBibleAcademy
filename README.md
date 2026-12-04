# Honing Bible Academy

Website and student portal for Honing Bible Academy (HBA) — a Christian theological training institution offering certificate programmes, diplomas, master classes and a digital library. Live at [www.honingbibleacademy.org.ng](https://www.honingbibleacademy.org.ng).

## What this app contains

- **Public site** — home, about, programmes (17 certificate programmes plus diploma, master class and higher-degree listings), admissions, faculty, events, FAQ, contact.
- **Admissions** — applications are handled through the Academy's official Google Form (linked throughout the site as `APPLICATION_FORM_URL` in `src/lib/constants.ts`). Portal accounts are created through `/enroll` (or Google sign-in).
- **Student portal (`/learn`)** — dashboard, progress and learning journal driven by the signed-in student's real enrollment records.
- **Digital library (`/learning/library`)** — e-books and commentaries, served from `public/uploads` with a built-in default catalogue (`src/lib/default-ebooks.ts`) and admin uploads.
- **Admin portal (`/admin`)** — students, admissions, courses, e-library uploads and settings, restricted to admin accounts (`src/lib/auth-helpers.ts`).

## Stack

- Next.js 16 (App Router) + React 19 + TypeScript
- NextAuth v4 (credentials + Google) with the Prisma adapter
- Prisma + SQLite
- Nodemailer for transactional email (welcome, admin notifications, contact form)

## Running locally

```bash
npm install
# .env needs at least: DATABASE_URL, NEXTAUTH_SECRET, NEXTAUTH_URL
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deployment

Deployed on Vercel. Note that the SQLite database file is currently bundled with the
serverless functions (`outputFileTracingIncludes` in `next.config.ts`), which the
deployment relies on — see the commit history for the serverless workarounds in place.
