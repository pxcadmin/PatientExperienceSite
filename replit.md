# Patient eXperience Consulting Website

## Overview

This is a healthcare consulting website for Patient eXperience Consulting (PXC), a boutique firm specializing in AI-powered patient experience transformation, leadership development, and practice optimization for medical practices in Central and Southern Florida. The application features a multi-page marketing site with dynamic county-based service pages, a blog, an e-commerce shop ("The Puzzle Shop"), and lead generation funnels designed to convert visitors into strategy session applicants.

The site showcases PXC's proprietary "Unified PX System" - consisting of three frameworks: The Puzzle Pyramid™ (deployment methodology), The IMPACT Framework™ (strategic transformation pillars), and the AI-Fueled People Powered PX Cycle™ (sustainability model).

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- **React 18** with TypeScript for type-safe component development
- **Vite** as the build tool and development server
- **Wouter** for client-side routing (lightweight React Router alternative)
- **TanStack Query v5** for server state management and data fetching
- **Framer Motion** for animations and interactive elements
- **React Hook Form** with Zod validation for form handling

**UI Framework:**
- **shadcn/ui** component library (Radix UI primitives + Tailwind CSS)
- **Tailwind CSS** for utility-first styling
- Design system configured in `components.json` with New York style variant
- Custom color palette based on PXC brand colors (#FB0000 red, #47d8ff cyan, #AEA1EA lilac, black/white). Banned: #B2EBF9, #FF2020, border-gray-200, text-gray-*, shadow-2xl/xl/lg on cards.
- **Banned-pattern guard:** `bash scripts/check-banned-patterns.sh` scans `client/src/` for the banned literals above (excluding shadcn primitives in `components/ui/` and the `--shadow-*` variable defs in `index.css`). It exits non-zero with file:line for any hit, so it can be wired into a pre-commit hook or CI step.

**Design Principles:**
- Mobile-first responsive approach
- Black backgrounds with cyan/violet text accents per brand guidelines
- Symmetrical layouts with clean lines
- High-contrast accessibility
- Motion and interactive elements for engagement

**Key Pages:**
- Home: Full 19-section marketing site rewrite (hero, pain points, frameworks, proof, comparison, pricing, testimonials, FAQ, CTA)
- About: Brand story, team, values
- Services: Comprehensive offer stack — free lead magnets (Strategy Session + AI Quiz), Tier 1 Engage Essentials™ ($97–$297/mo), Tier 2 Educate Advantage™ ($2K–$5K/6mo), Tier 3 Excel Transformation™ ($5K–$15K/mo), P3 Community ($197/mo), full tier comparison table, ROI stats, FAQ, final CTA
- Contact: Multi-step strategy session application form with FAQ
- Blog: Content marketing with featured posts
- County Pages: Dynamic geo-targeted service pages for 16 Florida counties

**Brand Color Discipline (STRICT):**
- Black: bg-black backgrounds
- Red: #FB0000 (primary CTA, accents)
- Cyan: #47d8ff (HSL 193 100% 64%) — secondary accents, highlights
- Lilac: #AEA1EA — tertiary accents, Tier 1 / P3 color
- White: text and light surfaces
- OLD #B2EBF9 is BANNED — never use it
- OLD #FF2020 is BANNED — always use #FB0000

### Backend Architecture

**Server Framework:**
- **Express.js** running on Node.js
- TypeScript for type safety across frontend and backend
- RESTful API endpoints under `/api` prefix

**Data Storage:**
- Currently using **in-memory storage** (`MemStorage` class) for development
- Schema defined with **Drizzle ORM** for future PostgreSQL migration
- Database models: BlogPosts, Products, CountyPages, ContactSubmissions

**API Structure (Full CRUD):**
- `/api/blog-posts` - GET (list/single), POST, PUT, DELETE
- `/api/products` - GET (list/single/popular), POST, PUT, DELETE
- `/api/county-pages` - GET (list/single), POST, PUT, DELETE
- `/api/contact` - POST for submissions
- `/api/contact-submissions` - GET (list/single), DELETE

**Development Features:**
- Hot module replacement via Vite middleware
- Request/response logging
- Error handling with runtime error modal overlay (Replit plugin)

### Data Models

**Blog Posts:**
- Fields: title, slug, excerpt, content, category, author, publishedDate, featuredImage, tags, featured flag
- Default author: Jennifer Radu (founder)

**Products:**
- Three categories: courses, consultations, community membership
- Fields: title, slug, description, price (in cents), features array, duration, popular flag
- Examples: Master Course ($1,997), Strategy Session (free), Playground Membership ($97/month)

**County Pages:**
- Dynamic service pages for 16 Florida counties (Orange, Seminole, Miami-Dade, etc.)
- Grouped by region (Central Florida, Southern Florida)
- Fields: county name, region, population stats, medical practice count

**Contact Submissions:**
- Lead capture for Puzzle Pyramid Strategy Sessions
- Fields: name, email, phone, practiceName, inquiryType, message, submittedAt
- Designed to integrate with Go High Level CRM

### Authentication & Authorization

Currently no authentication system implemented. The application is a public-facing marketing site with form submissions. Future iterations may require admin authentication for content management.

## External Dependencies

### Third-Party Services

**Go High Level (GHL) Integration (Planned):**
- CRM automation platform integration
- Form submissions trigger automation workflows
- Custom field mapping for contact data
- Automatic contact tagging (e.g., "strategy-applicant")
- Not yet implemented in codebase but referenced in project requirements

### APIs & SDKs

**Database:**
- Drizzle ORM (v0.39.1) configured for PostgreSQL
- Neon Database serverless driver (@neondatabase/serverless v0.10.4)
- Connection string via `DATABASE_URL` environment variable
- Migration files stored in `/migrations` directory

**UI Component Libraries:**
- Radix UI primitives (@radix-ui/react-*) - 25+ component packages
- Provides accessible, unstyled components for dialogs, dropdowns, accordions, etc.

**Utilities:**
- date-fns (v3.6.0) for date formatting
- clsx + tailwind-merge for conditional CSS classes
- class-variance-authority for component variant management
- zod (via drizzle-zod) for schema validation

### Fonts & Assets

**Typography:**
- Google Fonts: DM Sans (primary), Architects Daughter, Fira Code, Geist Mono
- Configured in `client/index.html`

**Asset Management:**
- Static assets referenced via `/attached_assets` directory
- Vite alias: `@assets` points to `attached_assets` folder
- Project documentation and brand materials stored as text files
- Jennifer Radu photos: blue_pretty, red_blazer, on_stage, speech, podcast_interview
- Framework visuals: unified_px_system, impactLONG
- Medical practice photos: admin_and_ma, med_staff_talking, three_staff_laughing

**Social preview images (Open Graph):**
- Sitewide default: `client/public/og-image.jpg`
- Per-page brand-matched variants live in `client/public/og/`
  - `services.jpg` — Services & Offer Stack overview
  - `about.jpg` — About / Founder (Jennifer Radu)
  - `county-<slug>.jpg` — One per Florida county landing page
- Pages opt in by passing `ogImage: ${SITE_URL}/og/<file>.jpg` to `useSEO`
- Images are generated by `scripts/generate-og-images.mjs` (SVG → JPG via ImageMagick + Nunito Black). Re-run the script if the brand template changes.

### Build & Development Tools

**Replit Integrations:**
- @replit/vite-plugin-runtime-error-modal - Development error overlay
- @replit/vite-plugin-cartographer - Development tooling
- @replit/vite-plugin-dev-banner - Development banner
- Only active in non-production environments with REPL_ID present

**Build Pipeline:**
- Vite for frontend bundling (outputs to `dist/public`)
- esbuild for server bundling (outputs to `dist`)
- TypeScript compilation checking via `tsc`
- PostCSS with Tailwind CSS and Autoprefixer

### Session Management

- connect-pg-simple (v10.0.0) for PostgreSQL session storage
- Configured but not yet actively used (no authentication implemented)

### Environment Requirements

**Required Environment Variables:**
- `DATABASE_URL` - PostgreSQL connection string (validated in drizzle.config.ts)
- `NODE_ENV` - Set to "development" or "production"

**Development:**
- Node.js with ES Modules support
- TypeScript 5.x for type checking
- Vite dev server runs on client directory root