import { defineConfig } from "vite";

// /photography/ and /resume/ are copies of index.html: the front page opens them as in-page views,
// so moving between them never loads a new page.
const PAGES = ["resume", "photography"];

// "/resume" -> "/resume/" so a typed or refreshed URL loads that page, not the home fallback.
function trailingSlash(req, res, next) {
  const [path, query] = req.url.split("?");
  if (!PAGES.includes(path.slice(1))) return next();
  res.statusCode = 301;
  res.setHeader("Location", `${path}/${query ? `?${query}` : ""}`);
  res.end();
}

// Dev server is reached through `tailscale serve` on :8451 (tailnet-only HTTPS proxy).
export default defineConfig({
  plugins: [
    {
      name: "trailing-slash",
      configureServer(server) { server.middlewares.use(trailingSlash); },
      configurePreviewServer(server) { server.middlewares.use(trailingSlash); },
    },
  ],
  build: {
    assetsInlineLimit: 0,
    rollupOptions: {
      input: { main: "index.html", ...Object.fromEntries(PAGES.map((p) => [p, `${p}/index.html`])) },
    },
  },
  server: { host: "127.0.0.1", port: 5181, strictPort: true, allowedHosts: [".ts.net"] },
});
