# JoeyLab

Joey's Lab — Interactive Robotics Laboratory Portal

A single-page academic-minimal laboratory website built with Vue 3, Vite, TypeScript, and Tailwind CSS.

## Local development

```bash
cd frontend
npm install
npm run dev
```

Open the URL shown in the terminal (typically `http://localhost:5173/`).

## Build

```bash
cd frontend
npm run build
```

Production output is written to `frontend/dist/`.

## GitHub Pages

**Live site:** https://1zjj.github.io/joeylab/

Deployment runs automatically on push to `main` via GitHub Actions (`.github/workflows/deploy.yml`).

If the repository name changes, update `base` in `frontend/vite.config.ts` to match:

```ts
base: '/your-repo-name/',
```

## Project structure

```text
JoeyLab/
├── docs/           # Project documentation
├── assets/         # Shared assets (not used by frontend build)
└── frontend/       # Vue 3 + Vite application
```
