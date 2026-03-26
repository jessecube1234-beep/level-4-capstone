# Vite + React Router + shadcn/ui (JavaScript) Template

This repository is a minimal SPA template designed for teaching and bootstrapping frontend projects.

## Included
- Vite + React (ES Modules)
- React Router (BrowserRouter via `createBrowserRouter`)
- Tailwind CSS v4 integrated as a Vite plugin
- ESLint (React + Hooks + React Refresh rules)
- shadcn/ui-ready structure (JavaScript mode)

## Requirements
- Node.js 22+ recommended

## Install and run
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
npm run preview
```

## Lint
```bash
npm run lint
npm run lint:fix
```

## Routing and deployment notes (S3/CloudFront)
This template uses BrowserRouter. In static hosting, the CDN must rewrite unknown routes back to `/index.html`.
For AWS CloudFront, configure custom error responses:
- 403 → `/index.html` (200)
- 404 → `/index.html` (200)

## shadcn/ui usage (JavaScript mode)
shadcn/ui is TypeScript-first, but it supports JavaScript components through the CLI.
This repo includes a `components.json` with `"tsx": false`.

Add more components:
```bash
npx shadcn@latest add button
npx shadcn@latest add card
npx shadcn@latest add input
```
