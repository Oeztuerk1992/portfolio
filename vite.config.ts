import { defineConfig } from "vite";

export default defineConfig({
  // "./" makes all paths relative, so the page also works on GitHub Pages.
  base: "./",
  build: {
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
