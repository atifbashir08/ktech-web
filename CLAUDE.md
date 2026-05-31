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
1. Home — Hero, intro, highlights, CTA
2. About Us — Company story, values, team
3. Services — 6 service cards (Web Dev, Mobile Apps, AI & ML, Cloud & DevOps, Enterprise Software, UI/UX Design)
4. Portfolio — Case study cards / project grid
5. Contact — Simple contact form (no backend needed, just UI)

## Coding Rules (ALWAYS follow these)
- Use functional React components only (no class components)
- Use TypeScript for all files (.tsx / .ts)
- Keep each component in its own file inside /src/components/
- Each page goes in /src/pages/
- Use CSS Modules for styling (filename.module.css)
- Use React Router v6 for navigation
- All components must be responsive (mobile-first)
- Never put placeholder "lorem ipsum" text — write realistic, professional copy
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

## Important Notes for Claude
- I am a complete beginner. Explain briefly why you're doing something when it's a new concept.
- Always write the complete file, not partial code.
- If you need to install a new package, tell me the exact npm command to run.
- When creating a new component, also tell me where to import it.