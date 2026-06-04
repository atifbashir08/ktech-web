# KTech Website — Project Brief

## Project Status
✅ Website is COMPLETE and BUILT.
🎯 Current Phase: DESIGN ENHANCEMENT ONLY.

**Rules for this phase:**
- DO NOT change page structure
- DO NOT change component layout
- DO NOT change any content or copy
- DO NOT add or remove sections
- ONLY improve: colors, fonts, shadows, animations, hover states, spacing, visual depth

---

## Project Overview
Marketing website for KTech — a software house.
Static React website, no backend.

**Tech Stack:**
- React + TypeScript
- React Router v6
- CSS Modules (each component has its own `.module.css`)
- Global variables in `src/styles/globals.css`
- Vite or Create React App (check package.json)

---

## Site Structure — 5 Pages (All Built)
1. **Home** — Hero, What We Do, Services preview, CTA
2. **About** — Company story, values, team
3. **Services** — 6 service cards
4. **Portfolio** — 6 project cards with category filter
5. **Contact** — Contact form + info

**The 6 Services:**
Web Development · Mobile Apps · AI & Machine Learning · Cloud & DevOps · Enterprise Software · UI/UX Design

---

## Design Direction — ENHANCED VERSION

### Color Palette (Replace old colors with these)
```css
--bg-base:      #080C14;   /* deepest background */
--bg-surface:   #0E1420;   /* cards, sections */
--bg-elevated:  #141B2B;   /* hover states, modals */

--brand:        #3B82F6;   /* primary blue */
--brand-glow:   #60A5FA;   /* lighter blue for glows */
--brand-cyan:   #06B6D4;   /* cyan accent */

--text-1:       #F1F5F9;   /* headings */
--text-2:       #94A3B8;   /* body text */
--text-3:       #475569;   /* muted labels */

--border-1:     rgba(255,255,255,0.06);
--border-2:     rgba(255,255,255,0.10);
--border-brand: rgba(59,130,246,0.30);
```

### Typography (Replace old fonts)
```
Display/Headings: Syne (700, 800) — strong and geometric
Body text: DM Sans (400, 500) — clean and readable

Google Fonts import:
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap');
```

### Animation System (Taste Skill Standards)
```css
/* Durations */
--dur-fast:   120ms;
--dur-normal: 220ms;
--dur-slow:   320ms;

/* Easing — CRITICAL: never use linear or ease-in for UI */
--ease-out: cubic-bezier(0.25, 1, 0.5, 1);    /* ease-out-quart */
--ease-in:  cubic-bezier(0.5, 0, 0.75, 0);     /* ease-in-quart */
--ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);

/* RULE: Cards hover = translateY (NOT scale) */
/* RULE: Buttons hover = translateY(-2px) + box-shadow */
/* RULE: Modal/overlay enter = scale(0.96→1), NOT scale(0→1) */
/* RULE: Exit animations always faster than enter */
```

### Shadow System (4-layer premium)
```css
--shadow-card:
  0 1px 2px rgba(0,0,0,0.25),
  0 4px 12px rgba(0,0,0,0.30),
  0 12px 32px rgba(0,0,0,0.20);

--shadow-card-hover:
  0 1px 2px rgba(0,0,0,0.3),
  0 8px 24px rgba(0,0,0,0.35),
  0 24px 60px rgba(0,0,0,0.30),
  0 0 40px rgba(59,130,246,0.08);

--shadow-glow:
  0 0 32px rgba(59,130,246,0.18),
  0 0 80px rgba(59,130,246,0.08);

--shadow-btn:
  0 8px 24px rgba(59,130,246,0.45);
```

---

## Coding Rules — Always Follow These
- Functional React components only
- TypeScript (.tsx for components, .ts for utilities)
- CSS Modules for all styling
- Always give complete updated file — never partial
- Tell me the exact file path of every file you give me
- Mobile responsive (mobile-first)
- Add `prefers-reduced-motion` media query to all animations
- When updating CSS, give the FULL updated module file

---

## Folder Structure
```
src/
  components/
    Navbar/       Navbar.tsx + Navbar.module.css
    Footer/       Footer.tsx + Footer.module.css
    ServiceCard/  ServiceCard.tsx + ServiceCard.module.css
    ProjectCard/  ProjectCard.tsx + ProjectCard.module.css
  pages/
    Home/         Home.tsx + Home.module.css
    About/        About.tsx + About.module.css
    Services/     Services.tsx + Services.module.css
    Portfolio/    Portfolio.tsx + Portfolio.module.css
    Contact/      Contact.tsx + Contact.module.css
  context/
    ThemeContext.tsx
  styles/
    globals.css        ← ALL design tokens live here
  App.tsx
  index.tsx
```

---

## Design Enhancement Progress
Update this as you complete each step:

- [ ] Step 1: globals.css — New design tokens (colors, fonts, shadows, animations)
- [ ] Step 2: index.html — Google Fonts import
- [ ] Step 3: Navbar — Frosted glass + scroll effect
- [ ] Step 4: Hero — Cursor glow + staggered entrance animation
- [ ] Step 5: ServiceCard — Physical hover (translateY + shadow)
- [ ] Step 6: Buttons — Premium hover states everywhere
- [ ] Step 7: ProjectCard — Hover with border glow
- [ ] Step 8: Scroll reveal — Fade-up on all sections
- [ ] Step 9: Contact section — CTA glow effect
- [ ] Step 10: Final audit — Animation review with Taste Skill rules

---

## AI Tool Being Used
VS Code with GitHub Copilot Chat.
Workflow: Open the file → Open Copilot Chat (Ctrl+Shift+I) → Paste prompt → Apply changes.