<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
the codes will be must neat and clean and maintainable and resuaable. 


LumaForge – Storefront Theme Studio
Development Roadmap — 10 Phases
Project tagline: Design Your Store. Customize Your Experience.

Project objective: Build a polished, responsive ecommerce theme customization dashboard with a left-side editor and a right-side live storefront preview. All customization must work locally without a backend or external API.

Global Instructions for Agent
Follow the existing project configuration; do not recreate or unnecessarily replace the project.
The project already uses Next.js 16.4.6, React 19, TypeScript, Tailwind CSS 4, shadcn/ui and Lucide React.
The existing app/page.tsx is a starter screen and will be replaced with the LumaForge dashboard.
Before changing Next.js code, read the relevant documentation available inside node_modules/next/dist/docs/, as instructed by the existing AGENTS.md.
Use the App Router, reusable components, strict TypeScript types and clean architecture.
Keep the interface visually polished, modern, premium, accessible and consistent.
Do not create a backend, database, API route or unnecessary server integration.
Do not invent features that are outside the assessment requirements.
Do not put the entire application inside one component.
Reuse the single mock-data source created in Phase 03.
Complete each Phase, run the relevant checks and report the result before proceeding.
Do not silently skip failed checks or leave broken functionality for later phases.



this is the project instructions :

Project Name: LumaForge – Storefront Theme Studio
Tagline: Design Your Store. Customize Your Experience.

Frontend Developer – Technical
Assessment
Project: QubeGrid – Theme Customization Interface
Position: Frontend Developer
Task end date: 16 Dec 11:59 PM.
Technology: Next.js, React, TypeScript, Tailwind CSS
Task Overview
Build a theme customization interface for an ecommerce store.
The application should allow users to customize different sections of a storefront and see
their changes instantly in a live preview.
The main objective is to evaluate your React skills, component architecture, state
management, TypeScript knowledge, and ability to build interactive user interfaces.
No backend or API integration is required. Use mock data and local state.
Main Requirements
A. Customization Dashboard
Create a dashboard with two main areas:
● Left side: Theme customization panel.
● Right side: Live storefront preview.
The customization panel should contain the following tabs:
1. General
2. Header
3. Hero Section
4. Featured Products
5. Footer
Users should be able to switch between tabs and customize the corresponding section.
B. Section Customization
Implement the following customization options:
General
● Store name.
● Primary color.
● Secondary color.
● Font selection.
Header
● Logo URL.
● Navigation menu items.
● Show/hide announcement bar.
Hero Section
● Heading.
● Subheading.
● Background image URL.
● Button text.
● Button URL.
● Enable/disable section.
Featured Products
● Section heading.
● Number of products to display.
● Select products from a predefined product list.
● Enable/disable section.
Footer
● Footer description.
● Social media links.
● Copyright text.
C. Live Preview
The preview must update instantly whenever the user changes any customization setting.
Additional requirements:
● Implement Desktop and Mobile preview modes.
● Preview should reflect all changes without refreshing the page.
● Disabled sections should disappear from the preview.
● Changes in primary and secondary colors should update the storefront theme
dynamically.
Technical Requirements
● Next.js App Router.
● React.js and TypeScript.
● Tailwind CSS.
● Reusable components.
● Proper TypeScript interfaces.
● React Hooks for state management.
● CSS variables for dynamic theme colors.
You may use Shadcn UI, Radix UI, Framer Motion, or other suitable libraries.
Bonus Challenges
These are optional:
● Implement undo/redo functionality.
● Add drag-and-drop reordering of storefront sections.
● Add image upload preview using local file selection (no upload API).
● Implement a reusable dynamic form renderer.
● Add smooth transitions when switching preview modes.
● Implement a confirmation dialog before discarding changes.
Deliverables
1. GitHub repository.
2. Live deployment link.
3. README with setup instructions.
4. Brief explanation of component architecture about state management.
Important: We are evaluating frontend engineering skills, not backend development. All
data should be handled locally using mock data and browser storage. Focus on clean
architecture, reusable components, proper state management, and a polished user
experience. Avoid putting the entire application inside one component.
