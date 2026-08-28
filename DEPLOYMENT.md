# GitHub Pages Deployment

This project uses **GitHub Actions** to build and deploy the Vite + React portfolio to GitHub Pages on every push to `main` or `master`.

## Pipeline overview

1. **Checkout** the repository
2. **Install** dependencies with `npm ci` (uses `package-lock.json`)
3. **Lint** with `npm run lint`
4. **Build** with `npm run build` (fails the workflow if the build fails)
5. **Deploy** the `dist/` folder to GitHub Pages via the official `actions/deploy-pages` action

Deployment only runs when the build job succeeds.

## One-time GitHub repository setup

After pushing this repository to GitHub, configure Pages once:

1. Open your repository on GitHub
2. Go to **Settings → Pages**
3. Under **Build and deployment**:
   - **Source**: `GitHub Actions`
4. Save the settings

No secrets or tokens are required for standard GitHub Pages deployment from the same repository.

## Site URL

| Repository type | Example repo name | Live URL |
|---|---|---|
| Project site | `PORTFOLIO` | `https://<username>.github.io/PORTFOLIO/` |
| User/organization site | `<username>.github.io` | `https://<username>.github.io/` |

The Vite `base` path is set automatically during CI based on the repository name.

## Local verification

```bash
npm ci
npm run lint
npm run build
```

To preview a production build locally:

```bash
npm run preview
```

To simulate the GitHub Pages base path for a project site named `PORTFOLIO`:

```bash
GITHUB_ACTIONS=true GITHUB_PAGES=true GITHUB_REPOSITORY=your-user/PORTFOLIO npm run build
npm run preview
```

## Environment variables

| Variable | Used by | Purpose |
|---|---|---|
| `GITHUB_PAGES` | CI build step | Enables GitHub Pages base path in Vite |
| `GITHUB_REPOSITORY` | CI (automatic) | Derives `/repo-name/` base path for project sites |
| `VITE_EMAILJS_*` | Contact form (optional) | EmailJS credentials — set in GitHub **Settings → Secrets and variables → Actions** if you use the contact form in production |

Do not commit secrets to the repository.

## Workflow file

`.github/workflows/deploy.yml`
