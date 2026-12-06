import { LanguageSwitcher } from "./language-switcher";
import { Navigation } from "./navigation";

/**
 * Starts the whole portfolio page and connects all parts.
 */
export class PortfolioApp {
  private languageSwitcher: LanguageSwitcher;
  private navigation: Navigation;

  constructor() {
    this.languageSwitcher = new LanguageSwitcher("languageButton");
    this.navigation = new Navigation(this.languageSwitcher);
  }

  /**
   * Starts every part of the page.
   */
  init(): void {
    this.languageSwitcher.init();
    this.navigation.init();
  }
}
