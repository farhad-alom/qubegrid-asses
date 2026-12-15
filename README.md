# LumaForge – Storefront Theme Studio

**Design Your Store. Customize Your Experience.**

LumaForge is a polished storefront theme customization dashboard built with the Next.js App Router. It pairs a left-side theme editor with a right-side live storefront preview, so every change appears instantly without a page refresh. The app runs entirely in the browser using centralized mock data and `localStorage` — there is no backend, database, API route, or required environment variable.

- **GitHub:** https://github.com/farhad-alom/qubegrid-asses
- **Live demo:** https://lumaforge-theme-studio.vercel.app

## Features

- Five editor tabs: **General**, **Header**, **Hero Section**, **Featured Products**, and **Footer**.
- Store name, primary/secondary colors, and font selection.
- Logo URL, editable navigation items, and announcement bar visibility/content.
- Hero heading, subheading, background image URL, button text/URL, and section toggle.
- Featured product heading, display count, catalog selection, and section toggle.
- Footer description, social links, and copyright text.
- Instant desktop and mobile storefront preview with animated preview-mode switching.
- Dynamic CSS variables for theme colors, readable contrast text, and font selection.
- Disabled sections are removed from the preview immediately.
- Local autosave, safe hydration, reset confirmation, and versioned storage migration.
- Light-only interface with a fixed color scheme (no dark mode), so editor text stays readable on every device.

## Technology stack

| Area | Technology |
| --- | --- |
| Framework | Next.js 16.4.6 (App Router, Turbopack) |
| UI | React 19, TypeScript 5 (strict mode) |
| Styling | Tailwind CSS 4, CSS variables, `tw-animate-css` |
| Components | shadcn/ui (`base-nova` style), Base UI, Radix-style primitives |
| Icons | Lucide React |
| Fonts | Geist, Geist Mono, Inter, DM Sans, Playfair Display via `next/font/google` |
| Tooling | ESLint 10, Prettier 3 |

Important dependencies are declared in `package.json`; no external service credentials are needed.

## Getting started

### Prerequisites

- Node.js 20.9 or newer (Node 24.x recommended)
- npm

### Install and run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create the optimized production build |
| `npm start` | Serve the production build locally |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript with `--noEmit` |
| `npm run format` | Format TypeScript/TSX files with Prettier |

## Project structure

```text
app/
  layout.tsx                 Root layout, global fonts, CSS and provider
  page.tsx                   Route entry point for the dashboard
  globals.css                Tailwind theme tokens and global styles

components/
  dashboard/                 Dashboard shell, topbar, logo and reset dialog
  editor/                    Tab navigation, reusable fields, section editors
  storefront/                Preview frame and individual storefront sections
  ui/                        Existing shadcn/ui button component
  theme-provider.tsx         Minimal wrapper component (light-only theme, no dark mode)

data/
  mockData.ts                Single source for products and initial theme

hooks/
  useThemeConfig.ts          Centralized theme state, history and persistence

lib/
  color.ts                   Contrast-color helper
  themeStorage.ts            Versioned localStorage load/save/clear helpers
  utils.ts                   Shared class-name utility

public/Images/                All nine supplied storefront images
types/
  theme.ts                   Shared TypeScript interfaces and section types
```

## Component architecture and state management

`app/page.tsx` renders `DashboardShell`, which owns only UI concerns: the active editor tab, desktop/mobile preview mode, status feedback, and the reset confirmation dialog. Each tab delegates to a focused editor component that receives a strongly typed settings slice and an immutable update callback.

`useThemeConfig` is the single source of truth for the active `StoreTheme`. It exposes typed per-section updaters (`updateGeneral`, `updateHeader`, `updateHero`, `updateFeaturedProducts`, `updateFooter`, and `updateSectionOrder`) plus undo, redo, and reset actions. Updates are immutable, no-op changes are ignored, and history is bounded to 50 entries.

`StorefrontPreview` receives the current theme as a prop. It maps the selected colors and font to storefront-only CSS variables, normalizes section order, and renders reusable section components. Because React re-renders the preview from the same state object used by the editors, every control updates the preview immediately. Hero, featured products, and announcement bar checks prevent disabled content from rendering.

## Mock data and local storage

All catalog and default theme values live in `data/mockData.ts`; no component defines its own product list. Shared models are defined in `types/theme.ts`.

`lib/themeStorage.ts` reads and writes a versioned `localStorage` payload after the component mounts, avoiding SSR/client mismatches. It sanitizes stored values, falls back to safe defaults for missing or malformed data, migrates older `v1` payloads, and ignores temporary `blob:` image URLs that cannot survive a reload. `Reset theme` clears both current and legacy storage keys and restores the original theme.

No API routes, server actions, databases, or external requests are used. Local image selection creates temporary browser object URLs that are revoked when replaced or unmounted.

## Supplied images

The nine provided images are included in `public/Images/`:

`backpack.jpg`, `handbag.jpg`, `hero-banner.jpg`, `perfume.jpg`, `sneakers.jpg`, `sports-shoes.jpg`, `sunglasses.jpg`, `tshirt.jpg`, and `watch.jpg`.

## Implemented bonus features

- Undo/redo with bounded history.
- Drag-and-drop storefront section reordering.
- Local image file preview using object URLs for the logo and hero background.
- Reusable dynamic form primitives in `components/editor/EditorField.tsx`.
- Smooth transitions when switching desktop/mobile preview modes.
- Confirmation dialog before discarding changes with theme reset.

## Deployment

The production build was deployed to Vercel and verified with HTTP 200:

**https://lumaforge-theme-studio.vercel.app**

To deploy your own copy, import the GitHub repository into Vercel and keep the default Next.js preset; no environment variables are required.

## Verification

The following checks pass locally and in the Vercel production build:

```bash
npm run typecheck
npm run lint
npm run build
```
