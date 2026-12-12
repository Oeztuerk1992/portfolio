import type { ParticleScene } from "../three/particle-scene";

/**
 * The small labels at the bottom of the screen (HUD = head-up display).
 * Shows the current chapter and the scroll progress, and moves the 3D camera with the mouse.
 */
export class CursorHud {
  private scene: ParticleScene | null;
  private chapter: HTMLElement;
  private progressBar: HTMLElement;

  /**
   * @param scene - The 3D scene, or null if the browser has no WebGL.
   */
  constructor(scene: ParticleScene | null) {
    this.scene = scene;
    this.chapter = document.getElementById("hudChapter") as HTMLElement;
    this.progressBar = document.getElementById("hudProgress") as HTMLElement;
  }

  /**
   * Connects mouse and scroll events.
   */
  init(): void {
    window.addEventListener("pointermove", (event) => this.handlePointer(event), { passive: true });
    window.addEventListener("scroll", () => this.updateProgress(), { passive: true });
    this.updateProgress();
  }

  /**
   * Shows the chapter number, e.g. "03 / 07".
   * @param chapterNumber - Current chapter, starting at 1.
   * @param chapterCount - Number of all chapters.
   */
  showChapter(chapterNumber: number, chapterCount: number): void {
    this.chapter.textContent = this.addZero(chapterNumber) + " / " + this.addZero(chapterCount);
  }

  /**
   * Hands the mouse position to the 3D scene, from -1 to 1.
   * @param event - The pointer event.
   */
  private handlePointer(event: PointerEvent): void {
    const pointerX = (event.clientX / window.innerWidth) * 2 - 1;
    const pointerY = (event.clientY / window.innerHeight) * 2 - 1;
    this.scene?.setPointer(pointerX, pointerY);
  }

  /**
   * Fills the thin line at the bottom according to the scroll position.
   */
  private updateProgress(): void {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
    this.progressBar.style.setProperty("--progress", String(progress));
  }

  /**
   * @param value - A number like 3.
   * @returns The number with a leading zero, like "03".
   */
  private addZero(value: number): string {
    return String(value).padStart(2, "0");
  }
}
