/** Part of an element (0 to 1) that must be visible before it fades in. */
const REVEAL_THRESHOLD = 0.15;

/**
 * Fades elements in as soon as they scroll into view.
 */
export class ScrollReveal {
  private elements: NodeListOf<HTMLElement>;

  /**
   * @param selector - CSS selector of the elements, e.g. ".reveal".
   */
  constructor(selector: string) {
    this.elements = document.querySelectorAll(selector);
  }

  /**
   * Starts watching all elements.
   * The class "js-ready" on <html> hides the elements first (see effects.css).
   * Without JavaScript this class is missing, so everything stays visible.
   */
  init(): void {
    document.documentElement.classList.add("js-ready");
    const options = { threshold: REVEAL_THRESHOLD };
    const observer = new IntersectionObserver((entries, watcher) => this.showVisible(entries, watcher), options);
    this.elements.forEach((element) => observer.observe(element));
  }

  /**
   * Adds the class "visible" to every element that is now on screen.
   * After that the element is no longer watched.
   * @param entries - Elements that changed.
   * @param observer - The observer that watches them.
   */
  private showVisible(entries: IntersectionObserverEntry[], observer: IntersectionObserver): void {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }
}
