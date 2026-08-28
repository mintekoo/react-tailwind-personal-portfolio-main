# Mintesino Tamene — Portfolio

Personal portfolio website for **Mintesino Tamene**, a Full Stack Developer based in Addis Ababa, Ethiopia. Built with React, Vite, and Tailwind CSS.

## Live Site

<!-- LIVE_SITE_START -->

🌐 [View Live Portfolio](https://mintekoo.github.io/react-tailwind-personal-portfolio-main/)

<!-- LIVE_SITE_END -->

## Features

- Responsive single-page layout with smooth scrolling
- Sections: Hero, About, Projects, Experience, Certifications, Contact
- Technology marquee with brand icons
- EmailJS-powered contact form (optional)
- Automated CI/CD deployment to GitHub Pages

## Tech Stack

- **Framework:** React 19
- **Build tool:** Vite (rolldown-vite)
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide React, React Icons
- **Contact:** EmailJS
- **CI/CD:** GitHub Actions → GitHub Pages

## Getting Started

### Prerequisites

- Node.js 20+
- npm

### Installation

Clone this repository from GitHub (**Code → Clone**), then:

```bash
npm ci
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Production build

```bash
npm run lint
npm run build
npm run preview
```

To test the production build with a GitHub Pages project-site base path:

```bash
GITHUB_ACTIONS=true GITHUB_PAGES=true GITHUB_REPOSITORY=<username>/<repository-name> npm run build
npm run preview
```

## Environment Variables

Copy [`.env.example`](./.env.example) to `.env.local` and fill in your EmailJS credentials if you want the contact form to work:

```bash
cp .env.example .env.local
```

| Variable | Description |
|---|---|
| `VITE_EMAILJS_SERVICE_ID` | EmailJS service ID |
| `VITE_EMAILJS_TEMPLATE_ID` | EmailJS template ID |
| `VITE_EMAILJS_PUBLIC_KEY` | EmailJS public key |

Never commit `.env` or `.env.local` to the repository.

## Deployment

This project deploys automatically to **GitHub Pages** on every push to `main` or `master`. The **Live Site** link at the top of this README is synced automatically after each successful deployment.

See [DEPLOYMENT.md](./DEPLOYMENT.md) for the full CI/CD pipeline details and one-time GitHub setup steps.

## Project Structure

```
src/
├── components/     # Reusable UI components
├── layout/         # Navbar, Footer
├── sections/       # Page sections (Hero, About, Projects, etc.)
├── utils/          # Helpers (e.g. assetUrl for GitHub Pages paths)
├── App.jsx
├── main.jsx
└── index.css
public/             # Static assets (images, favicon)
.github/workflows/  # GitHub Actions CI/CD
```

## Contact

- **Email:** mintesinottamen0917@gmail.com
- **GitHub:** [@mintekoo](https://github.com/mintekoo)
- **LinkedIn:** [in/minteko](https://www.linkedin.com/in/minteko/)
- **Location:** Addis Ababa, Ethiopia

## License

Private portfolio project. All rights reserved.
