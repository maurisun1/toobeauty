# Toobeauty

Next.js 15 (App Router) + TypeScript + Tailwind CSS.

## Stack

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS 4
- ESLint
- Netlify (`@netlify/plugin-nextjs`)

## Structure

```text
app/                 # Routes (App Router)
components/
  layout/            # Layout components
  ui/                # Reusable UI components
hooks/               # Custom React hooks
lib/                 # Shared utilities and helpers
styles/              # Global styles
public/              # Static assets
```

## Scripts

```bash
npm run dev      # Development server
npm run build    # Production build
npm run start    # Start production server
npm run lint     # ESLint
```

## Deploy (Netlify)

Configured via `netlify.toml`. Connect the repository or deploy with the Netlify CLI.
