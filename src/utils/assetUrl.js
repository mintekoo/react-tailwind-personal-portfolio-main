/**
 * Resolve a path to a file in the `public/` directory.
 * Uses Vite's BASE_URL so assets work on GitHub Pages project sites.
 *
 * @param {string} path - e.g. "hero-bg.jpg" or "/projects/project1.png"
 * @returns {string}
 */
export function assetUrl(path) {
  const normalized = path.replace(/^\//, "");
  return `${import.meta.env.BASE_URL}${normalized}`;
}
