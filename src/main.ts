/**
 * Entry point of the portfolio.
 * Vite starts the page from this file.
 */

// Font files are bundled with the page, so no request goes to Google (GDPR).
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";
import "./styles/index.css";

import { PortfolioApp } from "./classes/portfolio-app";

document.addEventListener("DOMContentLoaded", () => {
  const app = new PortfolioApp();
  app.init();
});
