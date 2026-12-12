import type { ParticleScene } from "../three/particle-scene";
import type { ShapeName, ShapeSide } from "../types/types";

/** Function that hears which chapter is on screen now. */
type ChapterListener = (chapterNumber: number, chapterCount: number) => void;

/**
 * Watches the chapters of the page while scrolling.
 * Each chapter (section with data-shape) tells the 3D scene which shape to form.
 */
export class ScrollDirector {
  private scene: ParticleScene | null;
  private chapters: HTMLElement[] = [];
  private listeners: ChapterListener[] = [];

  /**
   * @param scene - The 3D scene, or null if the browser has no WebGL.
   */
  constructor(scene: ParticleScene | null) {
    this.scene = scene;
  }

  /**
   * Finds all chapters and starts watching them.
   * Call this after the projects were added to the page.
   */
  init(): void {
    this.chapters = Array.from(document.querySelectorAll<HTMLElement>("[data-shape]"));
    const options = { rootMargin: "-45% 0px -45% 0px" };
    const observer = new IntersectionObserver((entries) => this.handleChapters(entries), options);
    this.chapters.forEach((chapter) => observer.observe(chapter));
  }

  /**
   * Other classes register here, e.g. the HUD with the chapter number.
   * @param listener - Gets the chapter number and the number of chapters.
   */
  onChapterChange(listener: ChapterListener): void {
    this.listeners.push(listener);
  }

  /**
   * Reacts to the chapter that reached the middle of the screen.
   * @param entries - Chapters that changed.
   */
  private handleChapters(entries: IntersectionObserverEntry[]): void {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        this.showChapter(entry.target as HTMLElement);
      }
    });
  }

  /**
   * Sends the shape of the chapter to the scene and tells the listeners.
   * @param chapter - The chapter in the middle of the screen.
   */
  private showChapter(chapter: HTMLElement): void {
    const shape = chapter.dataset.shape as ShapeName;
    const side = (chapter.dataset.side ?? "center") as ShapeSide;
    this.scene?.morphTo(shape, side);
    const chapterNumber = this.chapters.indexOf(chapter) + 1;
    this.listeners.forEach((listener) => listener(chapterNumber, this.chapters.length));
  }
}
