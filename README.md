# Manaye Workie — Portfolio

Personal portfolio: React + TypeScript + Vite, with a terminal-style security theme, light/dark modes and an interactive shell.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build into dist/
npm run preview    # serve the production build
```

## Edit content

All text lives in [`src/data.ts`](src/data.ts): profile, experience, projects, skills, certificates.
Static files are in `public/`:

| File | What |
|---|---|
| `public/photo.jpg` | profile photo |
| `public/Manaye_Workie_CV.pdf` | downloadable CV (phone number removed) |
| `public/certs/*.webp` | certificate images (student ID covered on the internship certificate) |

## Deploy to Vercel

1. Push this repo to GitHub.
2. In Vercel: **Add New → Project**, import the repo. Vercel detects Vite automatically
   (build command `npm run build`, output directory `dist`).
3. Deploy. Every push to `main` redeploys.
