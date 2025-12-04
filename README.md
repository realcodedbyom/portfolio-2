

## Project Structure

```plaintext
├── app/
│   ├── globals.css          # Global styles & design tokens
│   ├── layout.tsx           # Root layout with metadata
│   └── page.tsx             # Main page (assembles all sections)
├── components/
│   ├── hero-section.tsx     # Hero/landing section
│   ├── about-section.tsx    # About me section
│   ├── skills-section.tsx   # Skills showcase
│   ├── contact-section.tsx  # Contact & social links
│   ├── navigation.tsx       # Fixed navigation bar
│   └── ui/                  # shadcn/ui component library (pre-installed)
├── hooks/                   # Custom React hooks
├── lib/
│   └── utils.ts             # Utility functions (cn for classNames)
└── public/                  # Static assets (icons, placeholders)
```

---

## Core Files Explained

### 1. `app/page.tsx`- Main Page

The entry point that composes all sections together:

- Imports and renders: `Navigation`, `HeroSection`, `AboutSection`, `SkillsSection`, `ContactSection`
- Uses a simple vertical stack layout


### 2. `app/layout.tsx`- Root Layout

- **Fonts**: Inter (sans-serif) and Geist Mono (monospace)
- **SEO Metadata**: Title "slayerxd | OM - Full Stack Developer" with description
- **Icons**: Light/dark mode favicons
- **Analytics**: Vercel Analytics integration


### 3. `app/globals.css`- Design System

- **Color Palette**: Dark theme with cyan/teal accent (`oklch(0.78 0.18 185)`)
- **CSS Variables**: Full set of semantic tokens (background, foreground, primary, card, etc.)
- **Custom Animations**:

- `glow-pulse` - Pulsing glow effect for background orbs
- `float` - Floating animation for particles
- `shimmer` - Animated gradient text effect



- **Touch Optimization**: 44px minimum touch targets, disabled tap highlights


---

## Component Breakdown

### `hero-section.tsx`- Landing Area

- **Visual Effects**: Grid background, glowing orbs, floating particles
- **Content**: "Hey, I'm OM" headline with shimmer effect, "slayerxd" subtitle
- **CTAs**: "Get in touch" (primary) and "Learn more" (secondary) buttons
- **Scroll Indicator**: Animated bounce indicator at bottom
- **Animation**: Fade-in on mount using useState/useEffect


### `about-section.tsx`- Bio Section

- **Layout**: Two-column grid (label + content)
- **Content**: Personal introduction highlighting PHP, Python, Node.js expertise
- **Tags**: Backend Systems, Frontend Design, Data Analysis, API Development
- **Animation**: Intersection Observer triggers fade-in when scrolled into view


### `skills-section.tsx`- Skills Display

- **Data Structure**: Array of 6 skills with name, description, icon, and proficiency level
- **Skills Listed**:

- PHP Development (95%)
- Python Development (90%)
- Node.js Development (92%)
- Backend Systems (88%)
- Frontend Design (85%)
- Data Analysis (82%)



- **UI**: Cards with icons, descriptions, and animated progress bars
- **Animation**: Staggered fade-in, progress bars animate on visibility


### `contact-section.tsx`- Contact Info

- **Social Links**:

- GitHub: `github.com/realcodedbyom`
- Telegram: `@rundilundlegamera`
- Email: `om@slayerxd.com`



- **Layout**: Large headline + email link + social icons
- **Footer**: Copyright 2025, "Crafted with passion by OM"


### `navigation.tsx`- Fixed Header

- **Behavior**: Transparent when at top, blurred background on scroll
- **Links**: About, Skills, Contact (smooth scroll)
- **Active State**: Highlights current section based on scroll position
- **Mobile**: Hamburger menu with animated dropdown


---

## Key Patterns Used

| Pattern | Usage
|-----|-----
| **Intersection Observer** | Triggers animations when sections enter viewport
| **CSS Variables** | Theming via semantic design tokens
| **oklch Colors** | Modern color space for better gradients
| **Tailwind CSS v4** | Utility-first styling with `@theme inline`
| **Touch Targets** | 44px minimum for mobile accessibility
| **Active Scale** | `active:scale-[0.98]` for tactile button feedback


---

This is a single-page portfolio site built with Next.js 16, using a dark theme with cyan accents, scroll-triggered animations, and full mobile responsiveness with touch-optimized interactions.
