import { defineConfig } from "vite";

export default defineConfig({
  // "./" makes all paths relative, so the page also works on GitHub Pages.
  base: "./",
  build: {
    // Three.js alone is about 500 kB, so the default warning at 500 kB is too low.
    chunkSizeWarningLimit: 700,
    rollupOptions: {
      // Every HTML page of the site.
      input: {
        main: "index.html",
        imprint: "impressum.html",
        privacy: "datenschutz.html"
      }
    }
  }
});
