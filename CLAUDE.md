# KTech Website — Project Brief for Claude

## Project Overview
This is the official website for KTech, a software house.
It is a static React website (no backend).
The tech stack is: React, TypeScript, React Router, CSS Modules (or Tailwind CSS).

## Design Direction
- Dark mode first (primary theme is dark)
- Have both theme Dark and Light (can change with button)
- Modern, sleek, high-tech aesthetic
- No generic stock photos — use clean layouts, gradients, icons
- Color palette: dark backgrounds (#0a0a0f, #111118), accent colors (electric blue or cyan)
- Typography: modern, clean, professional

## Site Structure
The website has 5 main pages:
1. Home — Hero section, "What We Do" highlights, Services preview, CTA banner
2. About Us — Company story, values, team
3. Services — 6 service cards (Web Dev, Mobile Apps, AI & ML, Cloud & DevOps, Enterprise Software, UI/UX Design)
4. Portfolio — 6 project case study cards with category filter
5. Contact — Simple contact form (no backend needed, just UI)

## The 6 Services (use exactly these)
1. Web Development
2. Mobile Apps
3. AI & Machine Learning
4. Cloud & DevOps
5. Enterprise Software
6. UI/UX Design

## Coding Rules — Always Follow These
- Use functional React components only (no class components)
- All files use TypeScript (.tsx for components, .ts for utilities)
- Each component gets its own folder: src/components ComponentName/
- Each page gets its own folder: src/pages/PageName/
- Use CSS Modules for all styling (ComponentName.module.css)
- Use React Router v6 for all navigation
- All components must be mobile-responsive (mobile-first)
- Never use lorem ipsum — write realistic professional placeholder copy
- Always write complete files, never partial snippets
- Always add meaningful comments to code

## File Structure
src/
components/     ← Reusable parts (Navbar, Footer, ServiceCard, etc.)
pages/          ← Full pages (Home, About, Services, Portfolio, Contact)
styles/         ← Global CSS variables, reset
assets/         ← Icons, any images
App.tsx         ← Router setup
index.tsx       ← Entry point

## Current Status
[Update this section as you build]
- [y] Project setup complete
- [ ] Global styles and theme variables
- [ ] Navbar component
- [ ] Footer component
- [ ] Home page
- [ ] About page
- [ ] Services page
- [ ] Portfolio page
- [ ] Contact page
- [ ] Dark mode toggle
- [ ] Responsive testing

## Important Notes
- I am a complete beginner. When introducing a new concept, give a one-line explanation.
- Always give me complete files I can copy-paste — never partial code.
- If I need to install a package, give me the exact npm command.
- Tell me the exact file path where I should paste the code.
- After giving code, tell me what to do next (e.g., "now import this in App.tsx").