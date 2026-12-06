import { TRANSLATIONS, type TranslationKey } from "../data/translations";
import type { Language } from "../types/types";

/** Key under which the chosen language is saved in the browser. */
const STORAGE_KEY = "portfolio-language";

/** Function that runs after every language change. */
type LanguageListener = (language: Language) => void;

/**
 * Switches all page texts between German and English.
 * The chosen language is saved, so it stays after a reload.
 */
export class LanguageSwitcher {
  private button: HTMLButtonElement;
  private currentLanguage: Language;
  private listeners: LanguageListener[] = [];

  /**
   * @param buttonId - ID of the language button.
   */
  constructor(buttonId: string) {
    this.button = document.getElementById(buttonId) as HTMLButtonElement;
    this.currentLanguage = this.loadLanguage();
  }

  /**
   * Shows the saved language and connects the button.
   */
  init(): void {
    this.translatePage();
    this.button.addEventListener("click", () => this.toggleLanguage());
  }

  /**
   * Other classes register here to hear about language changes.
   * @param listener - Gets the new language.
   */
  onChange(listener: LanguageListener): void {
    this.listeners.push(listener);
  }

  /**
   * @returns The language that is shown right now.
   */
  getLanguage(): Language {
    return this.currentLanguage;
  }

  /**
   * Returns one text in the current language.
   * @param key - Name of the text, e.g. "navAbout".
   */
  getText(key: TranslationKey): string {
    return TRANSLATIONS[this.currentLanguage][key];
  }

  /**
   * Changes the language from German to English or back.
   */
  private toggleLanguage(): void {
    if (this.currentLanguage === "de") {
      this.currentLanguage = "en";
    } else {
      this.currentLanguage = "de";
    }
    this.saveLanguage();
    this.translatePage();
    this.listeners.forEach((listener) => listener(this.currentLanguage));
  }

  /**
   * Writes the right text into every element with a data-i18n attribute.
   */
  private translatePage(): void {
    const elements = document.querySelectorAll<HTMLElement>("[data-i18n]");
    elements.forEach((element) => {
      const key = element.dataset.i18n as TranslationKey;
      element.textContent = this.getText(key);
    });
    this.button.textContent = this.getText("languageButton");
    this.button.setAttribute("aria-label", this.getText("languageButtonLabel"));
    document.documentElement.lang = this.currentLanguage;
  }

  /**
   * Reads the saved language. Falls back to German.
   * try/catch: some browsers block storage (e.g. private mode).
   */
  private loadLanguage(): Language {
    try {
      const savedLanguage = localStorage.getItem(STORAGE_KEY);
      if (savedLanguage === "en") {
        return "en";
      }
    } catch {
      // Storage not allowed: just use German.
    }
    return "de";
  }

  /**
   * Saves the current language in the browser.
   */
  private saveLanguage(): void {
    try {
      localStorage.setItem(STORAGE_KEY, this.currentLanguage);
    } catch {
      // Storage not allowed: the language is simply not remembered.
    }
  }
}
