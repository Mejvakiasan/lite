# Bala Kumar Portfolio — Lightweight JSX Version

## Setup
```bash
npm install
npm run dev        # development server
npm run build      # production build → dist/
npm run preview    # preview production build
```

## Deploy options
- **Netlify**: drag & drop the `dist/` folder at netlify.com/drop
- **Vercel**: `npx vercel` in the project root
- **GitHub Pages**: push `dist/` to a `gh-pages` branch

## Stack
- React 19 + Vite
- Framer Motion (animations)
- Lucide React (icons)
- Pure CSS variables (no Tailwind)
- Zero backend — purely static

## Project data
Edit `public/project.json` to add/remove portfolio items.
Each item: `{ title, tag, year, desc, type ("photo"|"video"|"3d"), category, poster, src }`
