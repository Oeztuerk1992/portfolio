import { PROJECTS } from "../data/projects";
import { TYPING_WORDS } from "../data/typing-words";
import { ParticleScene } from "../three/particle-scene";
import type { Language } from "../types/types";
import { ContactForm } from "./contact-form";
import { CursorHud } from "./cursor-hud";
import { LanguageSwitcher } from "./language-switcher";
import { Navigation } from "./navigation";
import { ProjectGallery } from "./project-gallery";
import { ScrollDirector } from "./scroll-director";
import { ScrollReveal } from "./scroll-reveal";
import { TypingEffect } from "./typing-effect";

/**
 * Starts the whole portfolio page and connects all parts.
 */
export class PortfolioApp {
  private languageSwitcher: LanguageSwitcher;
  private scene: ParticleScene | null;
  private projectGallery: ProjectGallery;
  private navigation: Navigation;
  private scrollDirector: ScrollDirector;
  private cursorHud: CursorHud;
  private typingEffect: TypingEffect;
  private contactForm: ContactForm;
  private scrollReveal: ScrollReveal;

  constructor() {
    this.languageSwitcher = new LanguageSwitcher("languageButton");
    const language = this.languageSwitcher.getLanguage();
    this.scene = this.createScene();
    this.projectGallery = new ProjectGallery(PROJECTS, language);
    this.navigation = new Navigation(this.languageSwitcher);
    this.scrollDirector = new ScrollDirector(this.scene);
    this.cursorHud = new CursorHud(this.scene);
    this.typingEffect = new TypingEffect("typingText", TYPING_WORDS[language]);
    this.contactForm = new ContactForm(this.languageSwitcher);
    this.scrollReveal = new ScrollReveal(".reveal");
  }

  /**
   * Starts every part of the page.
   * The projects come first, because other parts look for their chapters.
   */
  init(): void {
    this.languageSwitcher.init();
    this.projectGallery.init();
    this.scene?.init();
    this.navigation.init();
    this.scrollDirector.init();
    this.scrollDirector.onChapterChange((number, count) => this.cursorHud.showChapter(number, count));
    this.cursorHud.init();
    this.typingEffect.start();
    this.contactForm.init();
    this.scrollReveal.init();
    this.languageSwitcher.onChange((language) => this.changeLanguage(language));
  }

  /**
   * Creates the 3D background.
   * Without WebGL the page still works, it just shows a calm gradient.
   * @returns The scene, or null if the browser has no WebGL.
   */
  private createScene(): ParticleScene | null {
    const canvas = document.getElementById("scene") as HTMLCanvasElement;
    try {
      return new ParticleScene(canvas);
    } catch {
      document.documentElement.classList.add("no-webgl");
      return null;
    }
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
