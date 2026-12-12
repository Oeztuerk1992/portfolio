import type { Language, ProjectData } from "../types/types";
import { Project } from "./project";

/** Chapters before the projects: Start, About me, Skills. */
const CHAPTERS_BEFORE_PROJECTS = 3;

/**
 * Builds one chapter and one index link per project.
 */
export class ProjectGallery {
  private container: HTMLElement;
  private navContactItem: HTMLElement;
  private projects: Project[];
  private language: Language;

  /**
   * @param projectData - Project data from projects.ts.
   * @param language - Start language.
   */
  constructor(projectData: ProjectData[], language: Language) {
    this.container = document.getElementById("projectChapters") as HTMLElement;
    this.navContactItem = document.getElementById("navContactItem") as HTMLElement;
    this.projects = projectData.map((data, index) => new Project(data, this.formatNumber(index)));
    this.language = language;
  }

  /**
   * Builds the chapters and index links once, then fills in the texts.
   */
  init(): void {
    this.container.innerHTML = this.projects.map((project) => project.getChapterHtml()).join("");
    this.addNavLinks();
    this.fillPanels();
  }

  /**
   * Writes the texts again in a new language.
   * The chapters stay the same, so the scroll watchers keep working.
   * @param language - "de" or "en".
   */
  setLanguage(language: Language): void {
    this.language = language;
    this.fillPanels();
  }

  /**
   * Puts the project links into the index, before "Contact",
   * and gives "Contact" the next number.
   */
  private addNavLinks(): void {
    const linksHtml = this.projects.map((project) => project.getNavHtml()).join("");
    this.navContactItem.insertAdjacentHTML("beforebegin", linksHtml);
    const contactNumber = this.navContactItem.querySelector(".nav-number") as HTMLElement;
    contactNumber.textContent = this.formatNumber(this.projects.length);
  }

  /**
   * Writes the glass panel of every project in the current language.
   */
  private fillPanels(): void {
    this.projects.forEach((project) => {
      const panel = document.getElementById(project.getPanelId()) as HTMLElement;
      panel.innerHTML = project.getPanelHtml(this.language);
    });
  }

  /**
   * @param index - Position in the project list, starting at 0.
   * @returns The number in the index, e.g. "04" for the first project.
   */
  private formatNumber(index: number): string {
    return String(index + CHAPTERS_BEFORE_PROJECTS + 1).padStart(2, "0");
  }
}
