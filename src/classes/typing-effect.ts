/** Milliseconds between two typed letters. */
const TYPING_DELAY = 90;

/** Milliseconds between two deleted letters. */
const DELETING_DELAY = 45;

/** Milliseconds the full word stays visible. */
const WORD_PAUSE = 1800;

/** Milliseconds before the next word starts. */
const NEXT_WORD_PAUSE = 400;

/**
 * Types words letter by letter, deletes them and starts the next word.
 * People who turned on "reduce motion" only see the first word.
 */
export class TypingEffect {
  private element: HTMLElement;
  private words: string[];
  private wordIndex = 0;
  private letterCount = 0;
  private isDeleting = false;

  /**
   * @param elementId - ID of the element that shows the text.
   * @param words - Words that are typed one after another.
   */
  constructor(elementId: string, words: string[]) {
    this.element = document.getElementById(elementId) as HTMLElement;
    this.words = words;
  }

  /**
   * Starts the endless typing loop.
   */
  start(): void {
    if (this.prefersReducedMotion()) {
      this.element.textContent = this.words[0];
      return;
    }
    this.tick();
  }

  /**
   * Replaces the words, e.g. after a language change, and starts from the beginning.
   * @param words - The new words.
   */
  setWords(words: string[]): void {
    this.words = words;
    this.wordIndex = 0;
    this.letterCount = 0;
    this.isDeleting = false;
    if (this.prefersReducedMotion()) {
      this.element.textContent = this.words[0];
    }
  }

  /**
   * @returns True if the user turned on "reduce motion" in the system settings.
   */
  private prefersReducedMotion(): boolean {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  /**
   * One step of the loop: change one letter, show it, plan the next step.
   */
  private tick(): void {
    this.updateLetterCount();
    this.showText();
    const delay = this.getNextDelay();
    setTimeout(() => this.tick(), delay);
  }

  /**
   * Adds one letter while typing or removes one while deleting.
   */
  private updateLetterCount(): void {
    if (this.isDeleting) {
      this.letterCount--;
    } else {
      this.letterCount++;
    }
  }

  /**
   * Shows the visible part of the current word.
   */
  private showText(): void {
    const currentWord = this.words[this.wordIndex];
    this.element.textContent = currentWord.substring(0, this.letterCount);
  }

  /**
   * Checks if a word is finished or fully deleted and returns the waiting time.
   * @returns Milliseconds until the next step.
   */
  private getNextDelay(): number {
    const currentWord = this.words[this.wordIndex];
    if (!this.isDeleting && this.letterCount === currentWord.length) {
      this.isDeleting = true;
      return WORD_PAUSE;
    }
    if (this.isDeleting && this.letterCount === 0) {
      this.isDeleting = false;
      this.goToNextWord();
      return NEXT_WORD_PAUSE;
    }
    return this.isDeleting ? DELETING_DELAY : TYPING_DELAY;
  }

  /**
   * Jumps to the next word. After the last word it starts again with the first.
   */
  private goToNextWord(): void {
    this.wordIndex++;
    if (this.wordIndex >= this.words.length) {
      this.wordIndex = 0;
    }
  }
}
