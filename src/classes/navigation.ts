import type { LanguageSwitcher } from "./language-switcher";

/** Pixels to scroll before the header gets a background. */
const HEADER_SCROLL_LIMIT = 50;

/**
 * Controls the header: background on scroll, burger menu and active link.
 */
export class Navigation {
  private header: HTMLElement;
  private nav: HTMLElement;
  private burger: HTMLButtonElement;
  private links: NodeListOf<HTMLAnchorElement>;
  private sections: NodeListOf<HTMLElement>;
  private languageSwitcher: LanguageSwitcher;

  /**
   * @param languageSwitcher - Gives the burger label in the current language.
   */
  constructor(languageSwitcher: LanguageSwitcher) {
    this.languageSwitcher = languageSwitcher;
    this.header = document.getElementById("header") as HTMLElement;
    this.nav = document.getElementById("nav") as HTMLElement;
    this.burger = document.getElementById("burger") as HTMLButtonElement;
    this.links = document.querySelectorAll(".nav-link");
    this.sections = document.querySelectorAll("section[id]");
  }

  /**
   * Connects all events of the navigation.
   * Call this after the projects were added, so their links and chapters are found.
   */
  init(): void {
    this.links = document.querySelectorAll(".nav-link");
    this.sections = document.querySelectorAll("section[id]");
    // passive: the browser does not need to wait for this code while scrolling.
    window.addEventListener("scroll", () => this.updateHeader(), { passive: true });
    this.burger.addEventListener("click", () => this.toggleMenu());
    this.links.forEach((link) => link.addEventListener("click", () => this.closeMenu()));
    document.addEventListener("keydown", (event) => this.closeOnEscape(event));
    this.languageSwitcher.onChange(() => this.updateBurgerLabel());
    this.updateBurgerLabel();
    this.watchSections();
  }

  /**
   * Gives the header a background as soon as the page is scrolled.
   */
  private updateHeader(): void {
    const isScrolled = window.scrollY > HEADER_SCROLL_LIMIT;
    this.header.classList.toggle("scrolled", isScrolled);
  }

  /**
   * Opens or closes the mobile menu.
   */
  private toggleMenu(): void {
    const isOpen = this.nav.classList.toggle("open");
    this.burger.classList.toggle("open", isOpen);
    this.burger.setAttribute("aria-expanded", String(isOpen));
    this.updateBurgerLabel();
  }

  /**
   * Closes the mobile menu.
   */
  private closeMenu(): void {
    this.nav.classList.remove("open");
    this.burger.classList.remove("open");
    this.burger.setAttribute("aria-expanded", "false");
    this.updateBurgerLabel();
  }

  /**
   * Closes the menu with the Escape key and puts the focus back on the burger.
   * @param event - The keyboard event.
   */
  private closeOnEscape(event: KeyboardEvent): void {
    if (event.key === "Escape" && this.nav.classList.contains("open")) {
      this.closeMenu();
      this.burger.focus();
    }
  }

  /**
   * Tells screen readers if the burger opens or closes the menu.
   */
  private updateBurgerLabel(): void {
    const isOpen = this.nav.classList.contains("open");
    const label = isOpen ? this.languageSwitcher.getText("burgerClose") : this.languageSwitcher.getText("burgerOpen");
    this.burger.setAttribute("aria-label", label);
  }

  /**
   * Watches which section is in the middle of the screen.
   * rootMargin shrinks the watched area to a line in the middle of the screen.
   */
  private watchSections(): void {
    const options = { rootMargin: "-50% 0px -50% 0px" };
    const observer = new IntersectionObserver((entries) => this.handleSections(entries), options);
    this.sections.forEach((section) => observer.observe(section));
  }

  /**
   * Marks the link of the section that just reached the middle.
   * @param entries - Sections that changed.
   */
  private handleSections(entries: IntersectionObserverEntry[]): void {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        this.markActiveLink(entry.target.id);
      }
    });
  }

  /**
   * Adds the class "active" only to the link of the given section.
   * aria-current tells screen readers which link is active.
   * @param sectionId - ID of the visible section.
   */
  private markActiveLink(sectionId: string): void {
    this.links.forEach((link) => {
      const isActive = link.getAttribute("href") === "#" + sectionId;
      link.classList.toggle("active", isActive);
      link.toggleAttribute("aria-current", isActive);
    });
  }
}
