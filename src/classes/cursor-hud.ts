import type { ParticleScene } from "../three/particle-scene";

/**
 * The small technical labels at the bottom of the screen (HUD = head-up display).
 * Shows the mouse position and the current chapter, and moves the 3D camera.
 */
export class CursorHud {
  private scene: ParticleScene | null;
  private coordinates: HTMLElement;
  private chapter: HTMLElement;
  private progressBar: HTMLElement;

  /**
   * @param scene - The 3D scene, or null if the browser has no WebGL.
   */
  constructor(scene: ParticleScene | null) {
    this.scene = scene;
    this.coordinates = document.getElementById("hudCoordinates") as HTMLElement;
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
   * Shows the mouse position from 0 to 1 and hands it to the 3D scene.
   * @param event - The pointer event.
   */
  private handlePointer(event: PointerEvent): void {
    const ratioX = event.clientX / window.innerWidth;
    const ratioY = event.clientY / window.innerHeight;
    this.coordinates.textContent = "X " + ratioX.toFixed(3) + "  Y " + ratioY.toFixed(3);
    this.scene?.setPointer(ratioX * 2 - 1, ratioY * 2 - 1);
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
