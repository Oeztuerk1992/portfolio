import { PROJECTS } from "../data/projects";
import { TYPING_WORDS } from "../data/typing-words";
import type { Language } from "../types/types";
import { ContactForm } from "./contact-form";
import { LanguageSwitcher } from "./language-switcher";
import { Navigation } from "./navigation";
import { ProjectGallery } from "./project-gallery";
import { ScrollReveal } from "./scroll-reveal";
import { TypingEffect } from "./typing-effect";

/**
 * Starts the whole portfolio page and connects all parts.
 */
export class PortfolioApp {
  private languageSwitcher: LanguageSwitcher;
  private navigation: Navigation;
  private typingEffect: TypingEffect;
  private projectGallery: ProjectGallery;
  private contactForm: ContactForm;
  private scrollReveal: ScrollReveal;

  constructor() {
    this.languageSwitcher = new LanguageSwitcher("languageButton");
    const language = this.languageSwitcher.getLanguage();
    this.navigation = new Navigation(this.languageSwitcher);
    this.typingEffect = new TypingEffect("typingText", TYPING_WORDS[language]);
    this.projectGallery = new ProjectGallery("projectList", ".filter-button", PROJECTS, language);
    this.contactForm = new ContactForm(this.languageSwitcher);
    this.scrollReveal = new ScrollReveal(".reveal");
  }

  /**
   * Starts every part of the page.
   */
  init(): void {
    this.languageSwitcher.init();
    this.languageSwitcher.onChange((language) => this.changeLanguage(language));
    this.navigation.init();
    this.typingEffect.start();
    this.projectGallery.init();
    this.contactForm.init();
    this.scrollReveal.init();
  }

  /**
   * Updates the parts that are built by TypeScript after a language change.
   * @param language - "de" or "en".
   */
  private changeLanguage(language: Language): void {
    this.typingEffect.setWords(TYPING_WORDS[language]);
    this.projectGallery.setLanguage(language);
  }
}
