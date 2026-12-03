# Vercel Deployment & Mobile Operations Guide (`vercel.md`)

## 1. Architecture Overview
- **Frontend**: React 19 + TypeScript + Vite 6 + Tailwind CSS v4 (`dist/`).
- **Serverless API**: `api/github-heatmap.ts` queries GitHub GraphQL (`contributionsCollection`) for `aviraL27` and caches responses at the edge (`s-maxage=3600, stale-while-revalidate=86400`).
- **Media Assets**: Optimized web assets live in `public/media/` (`landing.webp`, `my-pic.jpg`, and 9 compressed fast-start `.mp4` loops totaling ~10.9 MB). Raw unoptimized root originals and `.env` are excluded via `.gitignore`.

---

## 2. Environment Variables (Required for Live GitHub GraphQL)
In your **Vercel Dashboard → Project → Settings → Environment Variables**, add:

| Key | Value | Environments |
| :--- | :--- | :--- |
| `GITHUB_TOKEN` | Your GitHub Personal Access Token (`read:user`) | Production, Preview, Development |
| `GITHUB_USERNAME` | `aviraL27` | Production, Preview, Development |

> **Security Note:** `.env` is strictly gitignored and NEVER bundled into client-side JS. `/api/github-heatmap` executes solely on Vercel's Node serverless runtime. If `GITHUB_TOKEN` is temporarily missing in an environment, `/api/github-heatmap` automatically falls back to GitHub's public contributions endpoint so the heatmap still renders.

---

## 3. Build & Deployment Verification
Vercel automatically detects `vercel.json`:
- **Build Command**: `npm run build` (`tsc -b && vite build`)
- **Output Directory**: `dist`
- **Verify API after deploy**:
  Open `https://<your-vercel-domain>/api/github-heatmap` — confirm HTTP `200`, `"username": "aviraL27"`, `"source": "graphql"` (once `GITHUB_TOKEN` is set in Vercel), and 52+ weeks of contribution data.

---

## 4. Mobile & Phone-Control Checklist
1. **Viewport & Safe Areas**: `viewport-fit=cover` with `4px` cobalt border on `<640px` screens.
2. **Touch Targets**: All navbar links, drawer buttons, terminal copy triggers, and filter pills meet `>= 36–44px` tap sizing.
3. **Heatmap on Narrow Screens**: Horizontally scrollable inside its bordered card and auto-anchored to the most recent month on load; tap any square to inspect exact date & commit count.
4. **Bandwidth Protection**: Videos use `preload="metadata"` and auto-pause outside the viewport via `IntersectionObserver`.
5. **Deploying Updates from Phone**: Any commit pushed to `main` on `github.com/aviraL27/portfolio-aviral` triggers an automatic Vercel production build in ~30–45 seconds.
