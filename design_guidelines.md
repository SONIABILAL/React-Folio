# Design Guidelines: Sonia Bilal - Frontend Developer Portfolio

## Design Approach
**Reference-Based:** Drawing from Linear's precision, GitHub's developer aesthetic, and Awwwards-winning portfolios. Focus on sophisticated layouts, code-inspired details, and premium presentation that showcases technical mastery.

## Typography
**Fonts:** Inter (primary UI/body), JetBrains Mono (code snippets, technical details)

**Hierarchy:**
- Hero Headline: 4xl-6xl, font-bold (64-72px desktop)
- Section Headers: 3xl-4xl, font-semibold (36-48px)
- Subheadings: xl-2xl, font-medium (24-30px)
- Body: base-lg, font-normal (16-18px)
- Code/Technical: sm-base, JetBrains Mono (14-16px)
- Captions: sm, font-medium (14px)

## Layout System
**Spacing Units:** Tailwind units 2, 4, 6, 8, 12, 16, 20, 24 (focus on 4, 8, 12, 16 for consistency)

**Container Strategy:**
- Max-width: 7xl (1280px) for main content
- Section padding: py-20 lg:py-32
- Component gaps: gap-8 lg:gap-12
- Card padding: p-6 lg:p-8

## Core Components

**Navigation:** Fixed header with logo, menu links (About, Work, Skills, Contact), theme toggle. Semi-transparent backdrop with blur effect.

**Hero Section:** Full-height (min-h-screen) with large professional portrait image (left 40%), content overlay (right 60%). Name, title, brief tagline, dual CTAs.

**Project Cards:** Large preview image, project title, tech stack badges, description snippet, live/GitHub links. Hover reveals additional details with smooth transitions.

**Skill Badges:** Pill-shaped containers with technology logos/names. Grouped by category (Frontend, Backend, Tools).

**Contact Form:** Two-column layout (form left, contact info/map right). Input fields with floating labels.

**Footer:** Multi-column (Quick Links, Projects, Social, Newsletter). Copyright and attribution.

## Page Structure

**Home:** Hero → Featured Projects (3-column grid) → Skills Overview → CTA Section
**About:** Personal intro with image → Experience Timeline → Education → Interests grid
**Work/Projects:** Filter tabs by technology → Masonry grid of project cards → Load more
**Contact:** Hero section → Form + Info columns → Social links

## Images Section

**Hero Image:** Professional portrait or workspace shot, high-quality, positioned left side with content overlay. Subtle gradient overlay for text readability.

**Project Previews:** Desktop mockups or live site screenshots, 16:9 ratio, sharp and modern.

**About Page:** Candid professional photo, circular or rounded-rectangle frame.

**Background Textures:** Subtle grid pattern or code-inspired subtle overlays for sections (low opacity).

## Light/Dark Mode Strategy

**Light Mode:** White backgrounds, dark text (#1a1a1a), brand color (#edaf1c) for accents, light grays (#f5f5f5) for cards.

**Dark Mode:** Dark backgrounds (#0a0a0a), white/light gray text (#e5e5e5), brand color (#edaf1c) maintains vibrancy, elevated surfaces (#1a1a1a).

**Transitions:** All theme changes animate smoothly (200ms ease).

## Brand Color Usage (#edaf1c)
Primary CTAs, link hovers, active states, skill badge highlights, section accents, borders on focus states. Use sparingly for maximum impact.

**Buttons on Images:** Semi-transparent background with backdrop-blur, white text, border using brand color. No hover interactions specified—default button states handle all contexts.