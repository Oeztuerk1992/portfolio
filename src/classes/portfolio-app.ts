import { LanguageSwitcher } from "./language-switcher";

/**
 * Starts the whole portfolio page and connects all parts.
 */
export class PortfolioApp {
  private languageSwitcher: LanguageSwitcher;

  constructor() {
    this.languageSwitcher = new LanguageSwitcher("languageButton");
  }

  /**
   * Starts every part of the page.
   */
  init(): void {
    this.languageSwitcher.init();
  }
}
