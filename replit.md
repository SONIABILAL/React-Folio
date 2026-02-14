# Sonia Bilal - Frontend Developer Portfolio

## Overview

This is a professional multi-page portfolio website for Sonia Bilal, a Frontend Developer with 1 year of experience. The site showcases her skills, projects, and provides a contact form for potential clients or employers. It features a premium dark-themed design with the brand color `#edaf1c` (golden/amber), smooth page transitions, and a modern developer aesthetic inspired by Linear and GitHub.

The application is a full-stack project with a React frontend served by an Express backend, using PostgreSQL for storing contact form submissions.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework:** React 18 with Vite as the build tool
- **Language:** TypeScript
- **Routing:** Wouter (lightweight React router) with 5 pages: Home, About, Skills, Projects, Contact
- **Styling:** Tailwind CSS with CSS custom properties for theming, using the shadcn/ui component library (New York style)
- **Animations:** Framer Motion for page transitions and scroll animations
- **Forms:** React Hook Form with Zod validation via `@hookform/resolvers`
- **State Management:** TanStack React Query for server state (contact form submissions)
- **UI Components:** Extensive shadcn/ui component library in `client/src/components/ui/`
- **Fonts:** Outfit (display), Inter (body), JetBrains Mono (code) loaded via Google Fonts
- **Path Aliases:** `@/` maps to `client/src/`, `@shared/` maps to `shared/`, `@assets/` maps to `attached_assets/`

### Backend Architecture
- **Runtime:** Node.js with Express
- **Language:** TypeScript, executed via `tsx`
- **API:** Single REST endpoint `POST /api/contact` for contact form submissions
- **Validation:** Zod schemas shared between client and server (defined in `shared/routes.ts`)
- **Development:** Vite dev server integrated as Express middleware with HMR
- **Production:** Static files served from `dist/public/`, built via esbuild (server) + Vite (client)

### Data Storage
- **Database:** PostgreSQL via `drizzle-orm` with `node-postgres` driver
- **Schema:** Single `messages` table with fields: id (serial), name (text), email (text), phone (text, optional), message (text), createdAt (timestamp)
- **Migrations:** Managed via `drizzle-kit push` command
- **ORM Config:** Schema defined in `shared/schema.ts`, Drizzle config in `drizzle.config.ts`

### Shared Layer
- **`shared/schema.ts`:** Database schema definitions and Zod insert schemas (used by both client and server)
- **`shared/routes.ts`:** API route definitions with paths, methods, input schemas, and response schemas — acts as a type-safe API contract

### Key Design Decisions
1. **Dark-first theme:** The site uses a premium dark minimalist theme by default with CSS custom properties. The primary brand color is `#edaf1c` (HSL: 41 85% 52%).
2. **Shared validation:** Zod schemas are shared between frontend and backend to ensure consistent validation.
3. **Component-based architecture:** Pages compose shared components (Navigation, Footer, PageTransition) for consistent layout.
4. **No authentication:** This is a public portfolio site; no auth is needed.
5. **Single API endpoint:** The only server-side functionality is persisting contact form messages to PostgreSQL.

### Build System
- **Development:** `npm run dev` runs `tsx server/index.ts` which sets up Vite middleware for HMR
- **Production build:** `npm run build` runs a custom build script (`script/build.ts`) that builds the client with Vite and bundles the server with esbuild
- **Database sync:** `npm run db:push` uses drizzle-kit to push schema to PostgreSQL

## External Dependencies

### Database
- **PostgreSQL** — Required. Connection string must be provided via `DATABASE_URL` environment variable. Used to store contact form submissions.

### Key npm Packages
- **drizzle-orm / drizzle-kit** — ORM and migration tooling for PostgreSQL
- **express** — HTTP server framework
- **@tanstack/react-query** — Async state management for API calls
- **framer-motion** — Animation library for page transitions
- **react-hook-form + zod** — Form handling with schema validation
- **shadcn/ui + Radix UI** — Component library built on accessible Radix primitives
- **wouter** — Lightweight client-side routing
- **react-icons** — Icon library (used for WhatsApp icon via `react-icons/si`)
- **lucide-react** — Icon library for most UI icons
- **embla-carousel-react** — Carousel component
- **recharts** — Chart components (available but may not be actively used)

### External Services
- **Google Fonts** — Outfit, Inter, JetBrains Mono, DM Sans, Fira Code, Geist Mono fonts
- **Unsplash** — Project card images loaded from `images.unsplash.com`
- **WhatsApp Web** — Floating button links to `wa.me/03176153106`

### Replit-Specific
- **@replit/vite-plugin-runtime-error-modal** — Error overlay in development
- **@replit/vite-plugin-cartographer** — Dev tooling (dev only)
- **@replit/vite-plugin-dev-banner** — Dev banner (dev only)