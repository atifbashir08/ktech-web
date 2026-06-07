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
Marketing website for KTech — a software house based in Karachi, Pakistan.
Static React website, no backend.

**Tech Stack:**
- React + TypeScript
- React Router v6
- Framer Motion (already installed — use for all animations)
- CSS Modules (each component has its own `.module.css`)
- Global variables in `src/styles/globals.css`

---

## Site Structure — 5 Pages (All Built)
1. **Home** — Hero, What We Do, Services preview, Stats, CTA
2. **About** — Company story, values, team
3. **Services** — 6 service cards
4. **Portfolio** — 6 project cards with category filter
5. **Contact** — Contact form + info

**The 6 Services:**
Web Development · Mobile Apps · AI & Machine Learning · Cloud & DevOps · Enterprise Software · UI/UX Design

---

## Design Direction — ENHANCED VERSION

### Color Palette (Dark Theme — Default)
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

### Color Palette (Light Theme)
```css
--bg-base:      #FAFAF8;   /* warm white — NOT lavender */
--bg-surface:   #FFFFFF;
--bg-elevated:  #F4F3EF;

--brand:        #1B4DFF;   /* electric cobalt */
--brand-glow:   #4D7AFF;

--text-1:       #1A1916;
--text-2:       #6B6960;
--text-3:       #9A9892;

--border-1:     rgba(26,25,22,0.08);
--border-2:     rgba(26,25,22,0.14);
--border-brand: rgba(27,77,255,0.25);
```

### Typography — Inter Only
```
Font: Inter (weights 300, 400, 500, 600, 700, 800)
Source: Google Fonts — already imported in globals.css

Weight usage guide:
300 → large hero subtitles
400 → body paragraphs (NEVER justify body text — always left-align)
500 → nav links, labels, small UI text
600 → card titles, buttons, tags
700 → section headings
800 → hero headline, page titles

CRITICAL RULE: text-align: left everywhere. Remove text-align: justify
from globals.css p {} rule. Justified text causes river-spacing on narrow containers.
```

### Icon System — Tabler Icons (Replace All Emoji)
```
Package: @tabler/icons-react
Install: npm install @tabler/icons-react

CRITICAL: Remove ALL emoji icons (⚡ ✔️ 🚀 ✓ etc.)
Replace with Tabler outline icons, size=20, strokeWidth=1.5

Icon mapping:
⚡  Fast Delivery     → <IconBolt />
✔️  Quality First     → <IconShieldCheck />
🚀  Innovation Driven → <IconRocket />
✓   Web Development   → <IconCode />
✓   AI & ML           → <IconBrain />
✓   UI/UX Design      → <IconPalette />

Icon container styling:
- width: 40px, height: 40px
- border-radius: 10px
- background: var(--icon-accent-bg)
- color: var(--icon-accent-color)
- display: flex, align-items: center, justify-content: center
- margin-bottom: 16px
- transition: transform 200ms var(--ease-out)

On card hover: icon container does transform: scale(1.08)
All icons: aria-hidden="true" (card title provides the accessible label)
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
- Buttons hover = translateY(-2px) + box-shadow lift
- Button :active = translateY(0) snap back in var(--dur-fast)
- Modals appear = scale(0.96 → 1) — NEVER scale(0 → 1)
- Exit animations always faster than enter
- Never use transition: all — always specify exact properties
- Card entrance: staggerChildren 0.07s, y: 28→0, opacity 0→1, duration 0.45s
- Always wrap in @media (prefers-reduced-motion: reduce) guard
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

## Known Issues to Fix (Priority Order)
1. ❌ `text-align: justify` in globals.css `p {}` — remove immediately
2. ❌ All emoji icons (⚡ ✔️ 🚀 ✓) — replace with Tabler icons
3. ❌ Light theme background `#F0F4F8` too lavender — change to `#FAFAF8`
4. ❌ Card hover states missing on About and Services pages
5. ❌ Navbar no backdrop blur on scroll — add scroll-aware frosted glass
6. ❌ About page has large empty space at bottom — check padding/min-height
7. ❌ Portfolio card color stripes (4 colors) — replace with single accent system
8. ❌ Contact form button style inconsistent with site-wide primary button
9. ❌ Stats section: count-up animation not wired to intersection observer (check)
10. ❌ Footer needs 1px border-top separator from page content

---

## Coding Rules — Always Follow
- Functional React components only
- TypeScript (.tsx components, .ts utilities)
- CSS Modules for all styling
- Always give the COMPLETE updated file — never partial snippets
- Tell me the exact file path of every file
- Mobile responsive (mobile-first)
- Add prefers-reduced-motion to ALL animations
- When updating CSS, give the FULL updated module file
- Never use transition: all
- Never use scale() for card hover — use translateY(-6px) only
- Install packages with: npm install <package> (not yarn)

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
public/
  index.html     — Inter font import lives here
```

---

## Design Enhancement Progress — CURRENT STATE

**Already Done (from code review):**
- [x] Step 0:  globals.css — design tokens, Inter font, shadows, animations ✅
- [x] Step 0b: Home.tsx — Framer Motion, cursor glow, orbs, stagger entrance ✅
- [x] Step 0c: Home.module.css — grid pattern, card hover, stats bar ✅

**Remaining Steps:**
- [ ] Step 1:  globals.css — fix justify, fix light theme bg, add Tabler icon tokens
- [ ] Step 2:  Install @tabler/icons-react + replace emoji in Home.tsx
- [ ] Step 3:  Navbar — frosted glass + scroll-aware backdrop blur
- [ ] Step 4:  ServiceCard component — Tabler icons + physical hover
- [ ] Step 5:  ProjectCard component — border glow hover + consistent color system
- [ ] Step 6:  About page — fix empty space + typography + scroll reveals
- [ ] Step 7:  Services page — Tabler icons + card hover states
- [ ] Step 8:  Portfolio page — filter tab polish + card entrance animations
- [ ] Step 9:  Contact page — input focus states + button consistency
- [ ] Step 10: Footer — border-top separator + typography tightening
- [ ] Step 11: Mobile audit — check all pages at 375px
- [ ] Step 12: Animation audit — verify all Taste Skill rules across every file

---

## Claude Code Workflow (VS Code)
1. Open terminal in VS Code: Ctrl + ` (backtick)
2. Run Claude Code: type `claude` in terminal
3. Reference files: @Navbar.tsx or just describe what to edit
4. Apply changes → Save → Check browser (npm run dev must be running)
5. git add . && git commit -m "step X: description" after every working step

---

## MCP Tools Active in Claude Code
- **filesystem** — reads/writes all project files directly (built-in)
- **git** — for commits after each step (built-in)

**No additional MCP servers needed for this project.**
Claude Code can read and edit files directly — no extra MCPs required.

---

## npm run dev
Always keep `npm run dev` running in a separate terminal.
Check http://localhost:5173 (Vite default) after every change.