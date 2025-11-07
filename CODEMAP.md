# Code Map: praveen-anime-glow

Generated on 2025-10-20. This document gives a quick, practical overview of the project layout, dependencies, and key components to speed up onboarding and navigation.

## Overview
- Stack: React 18 + Vite 5 + TypeScript + Tailwind CSS + shadcn/ui + Radix UI + TanStack Query + React Router
- Entry: `index.html` -> `src/main.tsx` -> `src/App.tsx`
- Routing: BrowserRouter with routes `/` -> `src/pages/Index.tsx`, catch-all `*` -> `src/pages/NotFound.tsx`
- Styling: Tailwind (`tailwind.config.ts`), global CSS in `src/index.css`; design tokens and custom utilities defined there
- Aliases: `@` -> `src` (see `vite.config.ts` and `tsconfig*.json`)

## Scripts (package.json)
- dev: vite (dev server)
- build: vite build
- build:dev: vite build --mode development
- preview: vite preview
- lint: eslint .

## Dependencies (high-level)
- UI: shadcn/ui components under `src/components/ui/*` using Radix primitives
- Icons: lucide-react
- Forms: react-hook-form, zod, @hookform/resolvers
- State/data: @tanstack/react-query
- Router: react-router-dom v6
- Carousel/charts: embla-carousel-react, recharts
- Theming: next-themes
- Utilities: clsx, tailwind-merge, class-variance-authority

See full list in `package.json`.

## Vite config
- Host: `::`, Port: 8080
- Plugins: `@vitejs/plugin-react-swc`, `lovable-tagger` in development
- Alias: `@` -> `./src`

## TypeScript config
- `tsconfig.json` sets `paths` for `@/*` and relaxed strictness for app
- `tsconfig.app.json` includes `src/` with React JSX
- `tsconfig.node.json` for Vite config typing

## Tailwind setup
- Content globs cover `./pages`, `./components`, `./app`, `./src`
- Custom theme extends fonts, colors, gradients, shadows, radii
- Plugins: `tailwindcss-animate`
- Custom utilities and keyframes live in `src/index.css` (glow, float, slideUp, gridMove, scanlines)

## App flow
1) `index.html` mounts `#root` and loads `/src/main.tsx`
2) `src/main.tsx` renders `<App />`
3) `src/App.tsx` provides app providers: TanStack Query, TooltipProvider, Toasters (shadcn and Sonner), and Router
4) Routes
   - `/` -> `src/pages/Index.tsx`
   - `*` -> `src/pages/NotFound.tsx`

## Pages
- `src/pages/Index.tsx`
  - Composes the landing page sections in order: `Navigation`, `Hero`, `About`, `Services`, `Projects`, `Contact`, `Footer`
  - Also renders `BackgroundEffects` positioned behind
- `src/pages/NotFound.tsx`
  - Simple 404 with link back to `/`

## Components
- Core sections (landing):
  - `src/components/Navigation.tsx` — floating animated navbar with smooth-scroll to sections and social links
  - `src/components/Hero.tsx` — hero banner with gradient orbs, avatar image (`src/assets/hero-avatar.png`), CTA buttons
  - `src/components/About.tsx` — feature cards (Code/Palette/Lightbulb)
  - `src/components/Services.tsx` — numbered service rows (Modeling/Rendering/Animation)
  - `src/components/Projects.tsx` — grid of project tiles with gradients and hover effects
  - `src/components/Contact.tsx` — contact details and form; uses shadcn inputs and a toast via `useToast`
  - `src/components/Footer.tsx` — simple footer
  - `src/components/BackgroundEffects.tsx` — fullscreen animated decorations behind content

- UI library (shadcn): `src/components/ui/*`
  - Includes accordion, alert, alert-dialog, aspect-ratio, avatar, badge, breadcrumb, button, calendar, card, carousel, chart, checkbox, collapsible, command, context-menu, dialog, drawer, dropdown-menu, form, hover-card, input, input-otp, label, menubar, navigation-menu, pagination, popover, progress, radio-group, resizable, scroll-area, select, separator, sheet, sidebar, skeleton, slider, sonner, switch, table, tabs, textarea, toast, toaster, toggle, toggle-group, tooltip
  - These are generally re-exports or wrappers around Radix primitives with Tailwind styling

## Hooks and utils
- `src/hooks/use-mobile.tsx` — `useIsMobile()` returns boolean based on 768px breakpoint (matchMedia listener)
- `src/hooks/use-toast.ts` — shadcn-style toast store; exports `useToast()` hook and `toast()` imperative API
- `src/lib/utils.ts` — `cn(...classes)` to merge Tailwind classnames via `clsx` and `tailwind-merge`

## Styling
- `src/index.css` defines design tokens using CSS variables (HSL), gradients, glow shadows, and a set of utility animations/classes used across components.
- `src/App.css` contains some boilerplate styles from Vite template; not heavily used by the landing page components.

## Assets
- `src/assets/hero-avatar.png` — used by `Hero.tsx`
- Favicons and robots under `public/`

## IDs and navigation targets
- Sections expose the following ids consumed by the navbar or buttons:
  - About: `#about`
  - Services: `#services`
  - Projects: `#projects`
  - Contact: `#contact`

## Notable patterns
- Smooth scrolling is done via `element.scrollIntoView({ behavior: "smooth" })`
- Responsive detection with `useIsMobile()` hook available but not widely used in current sections
- Toasts come from `use-toast.ts` and are instantiated in Contact form on submit
- Heavy use of Tailwind utility classes and custom CSS variables to produce the “glow/anime” aesthetic

## How to run locally
1) Install dependencies
2) Start dev server on port 8080

Optional commands (PowerShell):

```
# install deps
npm install

# start dev server
npm run dev

# build for production
npm run build

# preview production build
npm run preview

# lint
npm run lint
```

## Quick extension points
- Add a new section under `src/components/` and include it in `src/pages/Index.tsx`
- Add a new route: import component and add a `<Route />` in `src/App.tsx`
- Add new shadcn component: generate under `src/components/ui/` and export as needed
- Re-theme: update CSS variables and Tailwind extend config in `tailwind.config.ts` and `src/index.css`

## File tree (key parts)
- `index.html`
- `vite.config.ts`
- `tailwind.config.ts`
- `src/`
  - `main.tsx`
  - `App.tsx`
  - `index.css`, `App.css`
  - `assets/hero-avatar.png`
  - `pages/Index.tsx`, `pages/NotFound.tsx`
  - `components/`
    - `Navigation.tsx`, `Hero.tsx`, `About.tsx`, `Services.tsx`, `Projects.tsx`, `Contact.tsx`, `Footer.tsx`, `BackgroundEffects.tsx`
    - `ui/*` (shadcn components)
  - `hooks/use-mobile.tsx`, `hooks/use-toast.ts`
  - `lib/utils.ts`

---
If you want this map to include prop types, state machines, or inter-component event flows, let me know and I’ll extend it.