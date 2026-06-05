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

### Color Palette
```css
--bg-base:      #080C14;   /* deepest background */
--bg-surface:   #0E1420;   /* cards, sections */
--bg-elevated:  #141B2B;   /* hover states */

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

### Typography — Inter Only
```
Font: Inter (weights 300, 400, 500, 600, 700, 800)
Source: Google Fonts

Google Fonts import (in public/index.html inside <head>):
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">

CSS Variables:
--font-display: 'Inter', sans-serif;
--font-body:    'Inter', sans-serif;

Weight usage guide:
300 → large hero subtitles
400 → body paragraphs
500 → nav links, labels, small UI text
600 → card titles, buttons, tags
700 → section headings
800 → hero headline, page titles
```

### Animation System — Taste Skill Standards
```css
/* Durations */
--dur-fast:    120ms;
--dur-normal:  220ms;
--dur-slow:    320ms;

/* Easing — never use linear or ease-in for hover */
--ease-out:    cubic-bezier(0.25, 1, 0.5, 1);     /* ease-out-quart */
--ease-in:     cubic-bezier(0.5, 0, 0.75, 0);      /* ease-in-quart */
--ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);  /* spring bounce */

Animation Rules (always follow):
- Cards hover = translateY(-6px) — NEVER scale()
- Buttons hover = translateY(-2px) + box-shadow
- Button :active = translateY(0) fast snap back
- Modals appear = scale(0.96 to 1) — NEVER scale(0 to 1)
- Exit animations always faster than enter
- Never use transition: all — always specify exact properties
```

### Shadow System — 4-Layer Premium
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

--shadow-btn:  0 8px 24px rgba(59,130,246,0.45);

--shadow-glow:
  0 0 32px rgba(59,130,246,0.18),
  0 0 80px rgba(59,130,246,0.08);
```

---

## Coding Rules — Always Follow
- Functional React components only
- TypeScript (.tsx components, .ts utilities)
- CSS Modules for all styling
- Always give the COMPLETE updated file — never partial snippets
- Tell me the exact file path of every file
- Mobile responsive (mobile-first)
- Add prefers-reduced-motion to all animations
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
    globals.css        — ALL design tokens live here
  App.tsx
  index.tsx
```

---

## Design Enhancement Progress
Update this as you complete each step:

- [ ] Step 1:  globals.css — new design tokens (colors, Inter font, shadows, animations)
- [ ] Step 2:  index.html — Inter Google Fonts import
- [ ] Step 3:  Navbar — frosted glass + scroll effect
- [ ] Step 4:  Hero — grid pattern + cursor glow + staggered entrance
- [ ] Step 5:  ServiceCard — physical hover (translateY + shadow)
- [ ] Step 6:  Buttons — premium hover states everywhere
- [ ] Step 7:  ProjectCard — border glow hover
- [ ] Step 8:  Scroll reveal — fade-up on all sections
- [ ] Step 9:  Contact — input focus states + CTA glow
- [ ] Step 10: About + Services — typography upgrade
- [ ] Step 11: Footer — typography and border enhancements
- [ ] Step 12: Animation audit — fix all Taste Skill violations
- [ ] Step 13: Mobile responsive check after all enhancements

---

## AI Tool Being Used
VS Code with GitHub Copilot Chat.

Workflow:
1. Open the file to edit in VS Code
2. Press Ctrl + Shift + I to open Copilot Chat
3. Type #file:filename.css to reference the file directly
4. Paste the prompt
5. Apply changes → Save (Ctrl + S) → Check browser
6. git commit after every working step

Useful Copilot commands:
- @workspace  — gives Copilot full project context
- #file:name  — references a specific file in your prompt
- /explain    — explains selected code
- /fix        — fixes selected broken code