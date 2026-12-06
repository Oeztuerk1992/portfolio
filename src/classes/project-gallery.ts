import type { Language, ProjectData, ProjectFilter } from "../types/types";
import { Project } from "./project";
import { TiltCard } from "./tilt-card";

/**
 * Shows all projects and filters them by category.
 */
export class ProjectGallery {
  private list: HTMLElement;
  private filterButtons: NodeListOf<HTMLButtonElement>;
  private projects: Project[];
  private currentFilter: ProjectFilter = "all";
  private language: Language;

  /**
   * @param listId - ID of the container for the cards.
   * @param filterButtonSelector - CSS selector of the filter buttons.
   * @param projectData - Project data from projects.ts.
   * @param language - Start language.
   */
  constructor(listId: string, filterButtonSelector: string, projectData: ProjectData[], language: Language) {
    this.list = document.getElementById(listId) as HTMLElement;
    this.filterButtons = document.querySelectorAll(filterButtonSelector);
    this.projects = projectData.map((data) => new Project(data));
    this.language = language;
  }

  /**
   * Connects the filter buttons and shows the projects.
   */
  init(): void {
    this.filterButtons.forEach((button) => {
      button.addEventListener("click", () => this.selectFilter(button));
    });
    this.render();
  }

  /**
   * Shows the projects again in a new language.
   * @param language - "de" or "en".
   */
  setLanguage(language: Language): void {
    this.language = language;
    this.render();
  }

  /**
   * Builds the HTML of all matching projects first and writes it once.
   * This is faster than innerHTML += inside a loop.
   */
  private render(): void {
    const visibleProjects = this.projects.filter((project) => project.matchesFilter(this.currentFilter));
    const cardsHtml = visibleProjects.map((project) => project.getHtml(this.language)).join("");
    this.list.innerHTML = cardsHtml;
    this.activateTiltCards();
  }

  /**
   * Saves the chosen filter and shows the matching projects.
   * @param button - The clicked filter button.
   */
  private selectFilter(button: HTMLButtonElement): void {
    this.currentFilter = button.dataset.filter as ProjectFilter;
    this.markActiveButton(button);
    this.render();
  }

  /**
   * Highlights only the clicked filter button.
   * aria-pressed tells screen readers which filter is on.
   * @param activeButton - The clicked filter button.
   */
  private markActiveButton(activeButton: HTMLButtonElement): void {
    this.filterButtons.forEach((button) => {
      const isActive = button === activeButton;
      button.classList.toggle("active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });
  }

  /**
   * Gives every new small project card the tilt effect.
   */
  private activateTiltCards(): void {
    const cards = this.list.querySelectorAll<HTMLElement>(".tilt-card");
    cards.forEach((card) => {
      const tiltCard = new TiltCard(card);
      tiltCard.init();
    });
  }
}
