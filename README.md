# Portfolio — Osama Al-younes

Personal portfolio website for a **Flutter Developer**, built with **Angular 21** (Standalone Components, Lazy Routing, NgRx, Tailwind CSS).

**Live site (after GitHub Pages setup):**  
https://osamayounes2003.github.io/portfolio-osama/

## Features

- Home, Projects, Project Details, UI Showcase, About, Contact pages
- GitHub API integration with 1-hour RxJS cache + auth interceptor
- Featured projects with UI gallery (Real Estate, Shaghlni Jobs, Friend's Cafeteria)
- Arabic/English i18n with RTL support
- Dark/Light theme (localStorage)
- Glassmorphism UI, GSAP scroll animations
- EmailJS contact form + WhatsApp / phone links

## Quick Start

```bash
npm install
npm start
```

Open http://localhost:4200

## Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Dev server |
| `npm build` | Production build |
| `npm run build:ghpages` | Production build with GitHub Pages base-href |
| `npm run deploy` | Manual deploy to `gh-pages` branch (local) |
| `npm test` | Unit tests |

## Project Detection (CI/CD)

| Setting | Value |
|---------|-------|
| Angular version | **21.2.x** (`@angular/core`) |
| Angular project name | `portfolio_osama` (`angular.json`) |
| npm package name | `portfolio-osama` (`package.json`) |
| SSR package | `@angular/ssr` installed |
| SSR build in `angular.json` | **Not enabled** (client-only build) |
| Build output (Angular 17+) | `dist/portfolio_osama/browser/` |

## GitHub Pages Deployment

Deployment is automated via GitHub Actions on every push to **`main`**.

### 1. Enable GitHub Pages

1. Push this repository to GitHub (repo name should be **`portfolio-osama`** for the default URLs to match).
2. Go to **Settings → Pages**.
3. Under **Build and deployment**:
   - **Source:** Deploy from a branch
   - **Branch:** `gh-pages` / `/ (root)`
4. Save.

> **Note:** Your local default branch is currently `master`. The workflow triggers on `main`. Either rename the branch to `main` (`git branch -m master main`) or update `.github/workflows/deploy.yml` to use `master`.

### 2. What the workflow does

1. Checks out the repo on `ubuntu-latest`
2. Detects Angular version, project name, and SSR status
3. Runs `npm ci`
4. Builds: `ng build --configuration=production --base-href=/portfolio-osama/`
5. Prepares SPA routing (`404.html`, `.nojekyll`) in the publish folder
6. Publishes `dist/portfolio_osama/browser/` to the **`gh-pages`** branch

### 3. Final URL

If the GitHub repository is `osamayounes2003/portfolio-osama`:

```
https://osamayounes2003.github.io/portfolio-osama/
```

The workflow uses `${{ github.event.repository.name }}` for `base-href`, so the URL adapts automatically if the repo name differs.

### 4. Manual deploy (optional)

```bash
# Windows PowerShell / Linux / macOS
npm run deploy
```

Or with a custom repo name:

```bash
# PowerShell
$env:GHPAGES_REPO_NAME="my-custom-repo"; npm run deploy

# Bash
GHPAGES_REPO_NAME=my-custom-repo npm run deploy
```

## Configuration

Edit `src/environments/environment.ts` (local) and `environment.prod.ts` (production):

| Key | Description |
|-----|-------------|
| `githubUsername` | Your GitHub username |
| `githubToken` | Personal Access Token — **never commit**; use GitHub Secrets for CI |
| `emailJs` | EmailJS service/template/public key |
| `siteUrl` | Production URL for SEO/OG tags |

## Build Output

```bash
npm run build
# → dist/portfolio_osama/browser/
```

## Project Structure

```
src/app/
├── core/          # services, interceptors, guards
├── shared/        # header, footer, gallery, directives
├── features/      # page components (lazy loaded)
├── models/        # TypeScript interfaces
├── store/         # NgRx actions, reducers, effects
└── data/          # static portfolio data

.github/workflows/deploy.yml   # GitHub Pages CI/CD
scripts/ghpages-prepare.mjs    # SPA + publish dir resolver
scripts/ghpages.mjs            # Local deploy helper
```

## Notes

- **Angular 17+ output:** Files are emitted to `dist/<project>/browser/` even without SSR.
- **SSR:** `@angular/ssr` is installed but not configured in `angular.json`; the workflow still detects and publishes the `browser/` folder.
- **Routing on GitHub Pages:** `404.html` is copied from `index.html` during deploy.
