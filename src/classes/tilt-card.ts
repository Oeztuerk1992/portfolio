/** Maximum tilt of a card in degrees. */
const TILT_MAX_DEGREES = 8;

/**
 * Tilts a card in 3D when the mouse moves over it.
 * The angles are handed to CSS as variables (--tilt-x, --tilt-y).
 */
export class TiltCard {
  private element: HTMLElement;

  /**
   * @param element - The card element.
   */
  constructor(element: HTMLElement) {
    this.element = element;
  }

  /**
   * Connects the mouse events of the card.
   * Only for a real mouse and only if the user allows motion.
   */
  init(): void {
    if (!this.isAllowed()) {
      return;
    }
    this.element.addEventListener("mousemove", (event) => this.tiltToMouse(event));
    this.element.addEventListener("mouseleave", () => this.setTilt(0, 0));
  }

  /**
   * @returns True if the device has a mouse and motion is not reduced.
   */
  private isAllowed(): boolean {
    const hasMouse = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reducesMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return hasMouse && !reducesMotion;
  }

  /**
   * Tilts the card towards the mouse.
   * The ratio goes from -1 (left/top edge) to 1 (right/bottom edge).
   * @param event - The mouse event.
   */
  private tiltToMouse(event: MouseEvent): void {
    const cardRect = this.element.getBoundingClientRect();
    const ratioX = ((event.clientX - cardRect.left) / cardRect.width) * 2 - 1;
    const ratioY = ((event.clientY - cardRect.top) / cardRect.height) * 2 - 1;
    this.setTilt(ratioY * -TILT_MAX_DEGREES, ratioX * TILT_MAX_DEGREES);
  }

  /**
   * Hands the angles to CSS.
   * @param degreesX - Tilt forwards and backwards.
   * @param degreesY - Tilt left and right.
   */
  private setTilt(degreesX: number, degreesY: number): void {
    this.element.style.setProperty("--tilt-x", degreesX + "deg");
    this.element.style.setProperty("--tilt-y", degreesY + "deg");
  }
}
