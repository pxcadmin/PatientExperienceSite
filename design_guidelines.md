# Patient eXperience Consulting - Design Guidelines

## Design Approach
**Reference-Based + Brand-Specific**: Drawing from the Backyard website's clean, organized aesthetic (as provided in screenshots) combined with PXC's bold healthcare consulting brand identity. This is a professional B2B healthcare consulting site requiring authority, trust, and conversion optimization.

---

## Core Design Principles

### Visual Identity
- **Primary Aesthetic**: Modern, crisp, clean lines inspired by Backyard's organized, professional layouts
- **Background Treatment**: Majority bright, shiny black (#000000 with slight gloss/gradient for depth)
- **Symmetry Mandate**: All section layouts must be perfectly symmetrical - rectangle boxes, card grids, content blocks
- **Visual Hierarchy**: Bold, organized, visually striking with clear content separation

---

## Color Palette

### Primary Colors (Strict Adherence Required)
Based on PXC brand materials - use ONLY these colors:
- **Primary Black**: 0 0% 5% (bright shiny black for backgrounds)
- **Primary Brand Color**: [Extract from provided materials - likely vibrant blue/teal]
- **Secondary Accent**: [From PXC materials - complementary to primary]
- **Success/CTA Green**: [For conversion elements]
- **Text on Dark**: 0 0% 98% (crisp white)
- **Text Secondary**: 0 0% 75% (light gray for supporting text)

**Critical**: Do NOT introduce colors outside the PXC palette. Maintain exact brand colors throughout.

---

## Typography

### Font Families
- **Headings**: Modern sans-serif, bold weight (Inter, Manrope, or similar professional font)
  - Hero: 3.5rem - 4.5rem (56px-72px)
  - H1: 2.5rem - 3rem (40px-48px)
  - H2: 2rem - 2.25rem (32px-36px)
  - H3: 1.5rem - 1.75rem (24px-28px)

- **Body**: Clean, readable sans-serif (same family, regular weight)
  - Large: 1.125rem (18px)
  - Base: 1rem (16px)
  - Small: 0.875rem (14px)

### Text Treatment
- Line height: 1.6 for body, 1.2 for headings
- Letter spacing: Tight for headings (-0.02em), normal for body
- Color contrast: High contrast white text on dark backgrounds for accessibility

---

## Layout System

### Spacing Primitives
**Consistent spacing using Tailwind units**: 4, 8, 12, 16, 20, 24, 32
- Section padding: py-16 to py-32 (desktop), py-12 (mobile)
- Component gaps: gap-8 to gap-12 for grids
- Container max-width: max-w-7xl
- Content max-width: max-w-4xl for text-heavy sections

### Grid System (Backyard-Inspired)
- **Symmetrical Layouts**: 2-column, 3-column, 4-column grids with equal spacing
- **Rectangle Sections**: Full-width colored sections with contained content, symmetrical arrangements
- **Consistent Breakpoints**:
  - Mobile: Single column (base)
  - Tablet: 2 columns (md:)
  - Desktop: 3-4 columns (lg:)

---

## Component Library

### Navigation
- **Main Header**: Sticky, dark background with logo left, navigation center/right
- **Sub-Navigation**: Dropdown for Florida county pages under Services
- **Mobile**: Hamburger menu with smooth slide-in drawer

### Hero Sections
- **Full-width Impact**: Large hero with compelling imagery or gradient overlay
- **Height**: 70vh-85vh for landing pages
- **Content**: Left-aligned or centered, bold headline, supporting text, dual CTAs
- **Image Usage**: Professional healthcare imagery (team collaborating, modern medical office, technology integration)

### Content Sections (Backyard Style)
- **Symmetrical Card Grids**: 3-column feature grids with icons, titles, descriptions
- **Alternating Layouts**: Image-text alternating sections with equal height
- **Box Sections**: Contained rectangle sections with background colors, perfect symmetry
- **Visual Separators**: Subtle lines or spacing between major sections

### Buttons & CTAs
- **Primary CTA**: Bold brand color, large size, prominent placement
- **Secondary CTA**: Outline style with blurred background when on images
- **Sizes**: Large (py-4 px-8), Medium (py-3 px-6), Small (py-2 px-4)
- **Hover**: No custom hover states - rely on component defaults

### Forms (Contact, Blog Comments)
- **Clean Inputs**: Dark backgrounds with light borders, white text
- **Labels**: Above inputs, bold, clear
- **Validation**: Inline with color-coded feedback
- **Layout**: Single column for contact forms, symmetrical field arrangements

### Cards (Services, Blog, Products)
- **Consistent Structure**: Image/icon top, title, description, CTA
- **Symmetrical Grids**: Perfectly aligned, equal heights
- **Hover Effects**: Subtle lift (transform: translateY(-4px))

---

## Page-Specific Guidelines

### Home Page
- Hero with Puzzle Pyramid Strategy Session CTA
- "Defining Moment" story section
- Transformation metrics (before/after comparison boxes)
- IMPACT Framework overview (6 pillars in grid)
- Testimonials/social proof section
- Final CTA section

### About Page
- Jennifer Radu authority positioning
- Origin story narrative
- Brand values grid (7 values in symmetrical layout)
- Milestones timeline

### Services Page
- Unified PX System visual explanation
- IMPACT Framework detailed breakdown
- Puzzle Pyramid methodology diagram
- AI-Fueled People Powered PX Cycle
- Engagement model options

### County Pages (Backyard-Inspired)
- Location-specific hero with county name
- Local market statistics
- Services tailored to county
- Contact CTA specific to region
- Consistent template across all counties

### The Puzzle Shop
- Product grid (courses, consulting packages)
- Clean product cards with images
- Shopping cart integration
- Clear pricing and CTAs

### Blog
- Grid layout for article listings
- Featured post section
- Category filters
- Individual post template with clear typography

---

## Images

### Hero Images
**Home Page**: Professional team collaboration in modern medical office setting, or abstract healthcare technology visualization
**About Page**: Jennifer Radu professional headshot or team photo
**Services Page**: Technology meets healthcare - AI/digital transformation imagery
**County Pages**: Florida location-specific images (city skyline, medical district)
**Blog**: Article-specific featured images
**Shop**: Product mockups for courses/packages

### Image Treatment
- High quality, professional photography
- Subtle overlays on heroes for text legibility
- Consistent aspect ratios within sections
- Optimize for web performance

---

## Animations
**Minimal, Professional**:
- Smooth page transitions
- Fade-in on scroll for sections (subtle)
- Hover lifts on cards
- No distracting animations - maintain professional tone

---

## Accessibility & Dark Mode
- High contrast maintained throughout (white text on dark backgrounds)
- Consistent dark mode across entire site (no light mode toggle needed)
- Form inputs styled for dark background with clear focus states
- ARIA labels for navigation and interactive elements

---

## SEO/AEO/GEO Optimization
- Schema markup for healthcare business, services, blog posts
- Meta descriptions optimized for patient experience consulting keywords
- Location-specific content for each Florida county page
- Authority content demonstrating healthcare consulting expertise
- Fast loading, optimized images, clean semantic HTML