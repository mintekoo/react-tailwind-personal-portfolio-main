import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const repositoryName = process.env.GITHUB_REPOSITORY?.split("/")[1];
const isGitHubPages =
  process.env.GITHUB_ACTIONS === "true" && process.env.GITHUB_PAGES === "true";

// Project sites: https://<user>.github.io/<repo>/
// User/organization sites: https://<user>.github.io/
const base =
  isGitHubPages && repositoryName && !repositoryName.endsWith(".github.io")
    ? `/${repositoryName}/`
    : "/";

// https://vite.dev/config/
export default defineConfig({
  base,
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
