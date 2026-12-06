import { TYPING_WORDS } from "../data/typing-words";
import { LanguageSwitcher } from "./language-switcher";
import { Navigation } from "./navigation";
import { ScrollReveal } from "./scroll-reveal";
import { TypingEffect } from "./typing-effect";

/**
 * Starts the whole portfolio page and connects all parts.
 */
export class PortfolioApp {
  private languageSwitcher: LanguageSwitcher;
  private navigation: Navigation;
  private typingEffect: TypingEffect;
  private scrollReveal: ScrollReveal;

  constructor() {
    this.languageSwitcher = new LanguageSwitcher("languageButton");
    const language = this.languageSwitcher.getLanguage();
    this.navigation = new Navigation(this.languageSwitcher);
    this.typingEffect = new TypingEffect("typingText", TYPING_WORDS[language]);
    this.scrollReveal = new ScrollReveal(".reveal");
  }

  /**
   * Starts every part of the page.
   */
  init(): void {
    this.languageSwitcher.init();
    this.languageSwitcher.onChange((language) => this.typingEffect.setWords(TYPING_WORDS[language]));
    this.navigation.init();
    this.typingEffect.start();
    this.scrollReveal.init();
  }
}
