import { defineConfig } from "vite";

const pagesBase = "/gavin-han-portfolio-2026/";
const usePages = process.env.GITHUB_PAGES === "true";

function prefixPublicAssets(base) {
  const root = base.replace(/\/$/, "");
  const pattern = /(["'`])(\/(?:brand|about|studies|video|thumbs|connect|process)\/[^"'`\s]*)\1/g;
  return {
    name: "prefix-public-assets",
    transform(code, id) {
      if (!id.includes("/src/")) return null;
      const next = code.replace(pattern, (_, quote, path) => `${quote}${root}${path}${quote}`);
      return next === code ? null : next;
    },
    transformIndexHtml(html) {
      return html.replace(pattern, (_, quote, path) => `${quote}${root}${path}${quote}`);
    },
  };
}

export default defineConfig({
  base: usePages ? pagesBase : "/",
  root: ".",
  publicDir: "public",
  appType: "spa",
  plugins: usePages ? [prefixPublicAssets(pagesBase)] : [],
  build: {
    outDir: "dist",
    assetsDir: "assets",
  },
});
