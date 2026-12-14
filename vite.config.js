import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import { fileURLToPath, URL } from "node:url";

// In dev, Vite proxies /api to the Express server on :4002.
export default defineConfig({
  // GitHub Pages serves the site under /<repo>/ — set via BASE_PATH in build:pages
  base: process.env.BASE_PATH ? process.env.BASE_PATH + "/" : "/",
  plugins: [vue()],
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  server: { port: 5173, proxy: { "/api": "http://localhost:4002" } },
  build: { outDir: "dist", sourcemap: false },
});
