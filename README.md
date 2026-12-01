<div align="center">

<img src="public/images/logo-original.png" alt="MULTI CREATIVES Logo" width="180" />

# MULTI CREATIVES

**Bilingual Creative & Technology Agency Platform with Supabase-Powered Admin CMS**

[![Next.js](https://img.shields.io/badge/Next.js-16.4.6-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.3.0-149ECA?style=flat-square&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3.3-06B6D4?style=flat-square&logo=tailwindcss)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-Auth_&_PostgreSQL-3ECF8E?style=flat-square&logo=supabase)](https://supabase.com/)

[Live Website](https://multi-creative.vercel.app/) · [GitHub Repository](https://github.com/mazen-alkhadami/multi-creative) · [Author LinkedIn](https://www.linkedin.com/in/mazen-alkhadami-10b08828b)

</div>

---

## Overview

**MULTI CREATIVES** is a bilingual (Arabic `RTL` primary / English `LTR` secondary) agency platform and internal content management system built with **Next.js 16 (App Router & Turbopack)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Supabase**.

The platform combines a quiet-luxury public storefront—featuring 7 core creative and engineering disciplines, portfolio case studies, a bilingual blog, and interactive scoping/print tools—with an authenticated `/admin` CMS for managing projects, services, team roles, cloud media uploads, and dynamic third-party tracking integrations.

---

## Visual Showcase

> Preview assets from `public/images/` (existing repository vector and brand assets):

<div align="center">
  <img src="public/images/services/website-design-development.svg" alt="Website Design & Development" width="260" />
  <img src="public/images/services/web-applications-development.svg" alt="Web Applications Development" width="260" />
  <img src="public/images/services/ai-automation-solutions.svg" alt="AI & Automation Solutions" width="260" />
</div>

---

## Verified Feature Matrix

Every feature below is classified strictly according to its verified implementation in the codebase:

| Feature | Status | Implementation Notes |
| :--- | :--- | :--- |
| **Bilingual Storefront (AR `RTL` / EN `LTR`)** | Implemented & Verified | `AppContext` (`useSyncExternalStore` + `localStorage`), `translations.ts`, bidirectional layout utilities |
| **Dark / Light Theme System** | Implemented & Verified | CSS custom properties in `src/styles/tokens.css`, Tailwind v4 `@theme`, `ThemeSwitcher` |
| **7 Service Detail Pages** | Implemented & Verified | Dynamic `/services/[slug]` backed by Supabase `services` table with `servicesData.ts` fallback |
| **Portfolio Showcase & Case Studies** | Implemented & Verified | `/portfolio` and `/portfolio/[slug]` backed by Supabase `projects` (`status = 'published'`) with `portfolioData.ts` fallback |
| **Bilingual Blog & FAQ** | Implemented & Verified | `/blog`, `/blog/[slug]`, and `/faq` powered by `blogData.ts` and `faqData.ts` |
| **Global Search Modal (`Cmd+K` / `Ctrl+K`)** | Implemented & Verified | Client-side bilingual search across services, portfolio, blog posts, and FAQs |
| **Admin CMS (`/admin`)** | Implemented & Verified | CRUD for portfolio projects (`/admin/portfolio`), services (`/admin/services`), and profile settings (`/admin/settings`) |
| **Supabase Auth & RBAC (`admin` / `editor`)** | Implemented & Verified | Middleware route guard (`src/middleware.ts`), `adminAuth.ts`, `/admin/login`, `/admin/set-password`, `/admin/auth/callback` |
| **Team Management & Invitations (`/admin/team`)** | Implemented & Verified | Admin-only user listing, activation/role updates, and Supabase invite dispatch via `/api/admin/team/invite` |
| **Cloud Media Uploads (Supabase Storage)** | Implemented & Verified | `/api/admin/upload` uploading to `portfolio-images` and `service-images` buckets (10 MB limit) |
| **Tracking Integrations Manager (`/admin/integrations`)** | Implemented & Verified | CRUD, approval workflow, placement (`head`, `body_start`, `body_end`), and version history restore |
| **Integration Code Analyzer** | Implemented & Verified (Hybrid) | `/api/admin/integrations/analyze` uses `GEMINI_API_KEY` when configured, with a deterministic rule-based static analyzer fallback |
| **PWA & Offline Caching** | Implemented & Verified | App Router `manifest.ts`, `public/sw.js`, `PwaRegister.tsx`, and PWA icon suite in `public/icons/` |
| **SEO, Sitemap, Robots & JSON-LD** | Implemented & Verified | `src/app/sitemap.ts`, `src/app/robots.ts`, OpenGraph metadata, and `ProfessionalService`/`WebSite` JSON-LD in `layout.tsx` |
| **MC AI Assistant (`/api/assistant`)** | Partially Implemented | Serves deterministic responses from a local bilingual keyword knowledge base (`AiAssistantService.getLocalKnowledgeReply`); does **not** call a live LLM |
| **Client Brief, Contact, Print & Quote Tools** | UI + WhatsApp Dispatch | `/request-project`, `/contact`, `/print-configurator`, and `/quote-builder` format and open `wa.me` WhatsApp links; `ProjectService.submitInquiry` is a client-side `DEMO-*` prototype without DB/email persistence |
| **Database Inquiry Persistence & Email Alerts** | Planned / Not Implemented | `DATABASE_URL`, `RESEND_API_KEY`, and `NOTIFICATION_EMAIL_TO` are listed in `.env.example` but not wired in `src/` |

---

## Technology Stack

| Category | Technology | Verified Version |
| :--- | :--- | :--- |
| **Framework** | Next.js (App Router + Turbopack) | `16.4.6` |
| **UI Library** | React / React DOM | `19.3.0` |
| **Language** | TypeScript (`strict: true`) | `^5` |
| **Styling** | Tailwind CSS + `@tailwindcss/turbopack` | `4.3.3` |
| **Motion & Icons** | `framer-motion` / `lucide-react` | `^14.14.0` / `^1.74.0` |
| **Backend & Auth** | `@supabase/supabase-js` / `@supabase/ssr` | `^2.119.2` / `^0.12.7` |
| **Linting** | ESLint + `eslint-config-next` | `^9` / `16.4.6` |

---

## Architecture Overview

1. **Public Rendering & Resilient Fallback**:
   - Public pages (`/`, `/about`, `/services`, `/portfolio`, `/blog`, `/faq`, `/contact`, `/request-project`, `/print-configurator`, `/quote-builder`, `/privacy`, `/terms`) compile cleanly as static or on-demand Next.js App Router routes. The production `next build` output reports **56 total routes** across public pages, dynamic routes, `/admin` CMS pages, `/api/**` endpoints, and system/metadata routes (`sitemap.xml`, `robots.txt`, `manifest.webmanifest`, icons).
   - Data fetchers in `src/lib/data/` (`projects.ts`, `services.ts`, `integrations.ts`) query Supabase and gracefully fall back to baseline TypeScript datasets (`src/data/`) when Supabase is offline or unconfigured.
2. **Admin CMS & Middleware Guard**:
   - `src/middleware.ts` intercepts `/admin/:path*`, refreshes `@supabase/ssr` session cookies, verifies `profiles.is_active`, and redirects unauthenticated or deactivated users to `/admin/login`.
   - *Next.js 16 Compatibility Note*: The current `src/middleware.ts` implementation produces a Next.js 16 deprecation notice during build (`The "middleware" file convention is deprecated. Please use "proxy" instead.`), as Next.js 16 recommends migrating to the `proxy` convention. It remains functional as-is and has not been migrated.
   - All `/api/admin/**` route handlers authenticate the session via `getCurrentAdminProfile()` or `requireAdmin()` (`src/lib/auth/adminAuth.ts`) before performing privileged operations with `createAdminClient()`.
3. **Database & Storage**:
   - PostgreSQL schema (`public.profiles`, `public.services`, `public.projects`, `public.project_services`, `public.integrations`, `public.integration_versions`) protected by Row Level Security (RLS) and `SECURITY DEFINER` role helpers (`public.is_admin()`, `public.is_active_editor()`).

---

## Directory Structure

```text
multi-creative/
├── public/
│   ├── icons/                     # PWA icons (192, 512, maskable, apple-touch-icon)
│   ├── images/
│   │   ├── logo-*.png             # Brand logos (original, gold, dark, light)
│   │   ├── portfolio/             # Baseline portfolio SVG mockups
│   │   └── services/              # Service vector illustrations
│   └── sw.js                      # Service worker for offline static asset caching
├── scripts/                       # Utility & icon/route audit scripts (excluded from ESLint)
├── supabase/
│   └── migrations/
│       ├── 001_schema.sql         # Core tables, indexes, and triggers
│       ├── 002_rls_policies.sql   # RLS policies and SECURITY DEFINER role functions
│       ├── 003_storage.sql        # Public storage buckets and object policies
│       └── 004_seed_data.sql      # Seed data for 7 services and 6 baseline projects
├── src/
│   ├── app/
│   │   ├── admin/                 # Protected CMS pages (login, dashboard, portfolio, services, team, integrations, settings)
│   │   ├── api/
│   │   │   ├── admin/             # Authenticated admin REST endpoints (projects, services, team, upload, integrations, profile, auth)
│   │   │   └── assistant/         # Local knowledge-base assistant endpoint
│   │   ├── blog/                  # Blog listing & [slug] detail routes
│   │   ├── portfolio/             # Portfolio listing & [slug] case study routes
│   │   ├── services/              # Services overview & dynamic [slug] routes
│   │   ├── about/, contact/, faq/, privacy/, terms/
│   │   ├── print-configurator/, quote-builder/, request-project/
│   │   ├── layout.tsx, globals.css, manifest.ts, robots.ts, sitemap.ts
│   ├── components/
│   │   ├── admin/                 # ProjectForm, ServiceForm
│   │   ├── integrations/          # DynamicIntegrations runtime injector
│   │   ├── layout/                # Header, Footer, ClientLayoutShell, PageShell
│   │   ├── pwa/                   # PwaRegister
│   │   └── ui/                    # Reusable UI primitives, modals, and interactive tools
│   ├── context/                   # AppContext (language, RTL/LTR, theme, global search)
│   ├── data/                      # Baseline bilingual datasets & contactConfig.ts
│   ├── hooks/                     # Custom React hooks
│   ├── lib/
│   │   ├── auth/                  # adminAuth.ts (RBAC & session resolution)
│   │   ├── data/                  # Supabase public data fetchers + transformers
│   │   ├── integrations/          # Hybrid static + Gemini script analyzer
│   │   └── supabase/              # Browser, server, and service-role admin clients
│   ├── sections/                  # Page-level UI sections
│   ├── services/                  # Client service wrappers (aiAssistantService, projectService)
│   ├── styles/                    # Design tokens (tokens.css)
│   └── middleware.ts              # /admin route protection & session refresh
├── .env.example
├── eslint.config.mjs
├── next.config.ts
├── package.json
└── tsconfig.json
```

---

## Getting Started

### Prerequisites

- **Node.js** `>= 20.9.0` (required by installed `next@16.4.6`; root `package.json` does not define an `engines` field)
- **npm** (included with Node.js)
- A **Supabase** project (required for `/admin` CMS, authentication, and cloud uploads; the public storefront can also run using built-in baseline fallback data)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/mazen-alkhadami/multi-creative.git

# 2. Navigate to the project directory
cd multi-creative

# 3. Install dependencies
npm install

# 4. Create your local environment file
cp .env.example .env.local
```

### Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Environment Variables

### Active Variables (Used in `src/`)

| Variable | Scope | Required | Description |
| :--- | :--- | :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | Public | Recommended | Canonical site URL for metadata, `sitemap.xml`, `robots.txt`, and team invite redirects (defaults to `https://multicreatives.com`) |
| `NEXT_PUBLIC_SUPABASE_URL` | Public | For CMS / Auth | Your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Public | For CMS / Auth | Your Supabase anonymous public key |
| `SUPABASE_SERVICE_ROLE_KEY` | **Server-only** | For Admin APIs | Supabase Service Role secret key used exclusively in server-side admin routes (`src/lib/supabase/admin.ts`). **Never expose to the client or commit to Git.** |
| `GEMINI_API_KEY` | **Server-only** | Optional | Enables AI-assisted script inspection in `/api/admin/integrations/analyze`; falls back to the built-in static rule analyzer when omitted |

> **Note on `.env.example`:** `.env.example` also lists `NEXT_PUBLIC_WHATSAPP_NUMBER`, `MC_AI_API_KEY`, `MC_AI_PROVIDER`, `DATABASE_URL`, `RESEND_API_KEY`, `NOTIFICATION_EMAIL_TO`, `NEXT_PUBLIC_ONESIGNAL_APP_ID`, and `NEXT_PUBLIC_GA_ID` as future/planned configuration keys. None of these variables are currently read in `src/`.

---

## Supabase Database Setup & Migrations

Execute the SQL migrations in `supabase/migrations/` in **exact numerical order** using the Supabase SQL Editor (or Supabase CLI):

1. `supabase/migrations/001_schema.sql` — Creates `profiles`, `services`, `projects`, `project_services`, `integrations`, `integration_versions`, indexes, and `handle_new_user` / `set_updated_at` triggers.
2. `supabase/migrations/002_rls_policies.sql` — Enables RLS across all tables, creates `is_admin()` and `is_active_editor()` `SECURITY DEFINER` helpers, and sets access policies.
3. `supabase/migrations/003_storage.sql` — Provisions public storage buckets `portfolio-images` and `service-images` (10 MB limit) with editor/admin write policies.
4. `supabase/migrations/004_seed_data.sql` — Seeds the 7 core services and 6 baseline concept projects idempotently.

To access `/admin`, create a user in Supabase Authentication and ensure their row in `public.profiles` has `role = 'admin'` and `is_active = true`.

---

## Validation & Build Commands

```bash
# TypeScript strict type checking
npx tsc --noEmit

# ESLint validation
npm run lint

# Production build (Next.js 16 Turbopack)
npm run build

# Start production server locally
npm run start
```

---

## Deployment (Vercel)

1. Import `https://github.com/mazen-alkhadami/multi-creative` into **Vercel**.
2. Keep the default build command (`npm run build`) and output settings.
3. Configure the active environment variables (`NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, and optionally `GEMINI_API_KEY`) in **Vercel Project Settings → Environment Variables**.
4. Ensure your Vercel deployment URL is added to **Supabase Authentication → URL Configuration** (`Site URL` and `Redirect URLs`, e.g. `https://your-domain.vercel.app/admin/auth/callback`).

---

## Security Considerations

- **Service Role Isolation**: `SUPABASE_SERVICE_ROLE_KEY` is only imported in server-side modules (`src/lib/supabase/admin.ts`) and never exposed to client bundles.
- **Row Level Security (RLS)**: Public `anon` queries can only read `published` projects, `visible` services, and `active + approved` integrations. Draft projects and admin data are protected by `public.is_active_editor()` and `public.is_admin()`.
- **Middleware & API Defense-in-Depth**: `src/middleware.ts` guards `/admin/:path*`, and every `/api/admin/**` route independently re-verifies the authenticated user and active profile on the server.
- **Static & AI Script Auditing**: Third-party tracking snippets added via `/admin/integrations` undergo security risk and conflict analysis before activation and support one-click version rollback.

---

## Author

**Mazen Alkhudami**

- GitHub: [@mazen-alkhadami](https://github.com/mazen-alkhadami)
- LinkedIn: [Mazen Alkhudami](https://www.linkedin.com/in/mazen-alkhadami-10b08828b)

---

## Copyright & License

All brand assets, visual geometry (`public/images/logo-original.png`), and source code are proprietary to **MULTI CREATIVES**. (This is a proprietary ownership notice rather than an open-source license.)
