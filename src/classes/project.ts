import { TRANSLATIONS } from "../data/translations";
import {
  getListItemTemplate,
  getProjectCardTemplate,
  getProjectContributionsTemplate,
  getProjectImageTemplate,
  getProjectLinkTemplate,
  getProjectPlaceholderTemplate,
  getProjectScreenTemplate,
  getProjectTeamTemplate
} from "../templates/project-templates";
import type { Language, ProjectData, ProjectFilter } from "../types/types";

/**
 * One project of the portfolio.
 */
export class Project {
  private data: ProjectData;

  /**
   * @param data - Project data from projects.ts.
   */
  constructor(data: ProjectData) {
    this.data = data;
  }

  /**
   * Checks if the project fits the chosen filter.
   * @param filter - "all" or a category like "api".
   * @returns True if the project should be shown.
   */
  matchesFilter(filter: ProjectFilter): boolean {
    return filter === "all" || filter === this.data.category;
  }

  /**
   * @returns True if the card should tilt on mouse move.
   */
  canTilt(): boolean {
    return !this.data.isFeatured;
  }

  /**
   * Prepares all parts and returns the HTML of the project card.
   * @param language - "de" or "en".
   */
  getHtml(language: Language): string {
    return getProjectCardTemplate({
      cardClass: this.getCardClass(),
      title: this.data.title,
      imageHtml: this.getImageHtml(language),
      teamHtml: this.getTeamHtml(language),
      description: this.data.description[language],
      contributionHtml: this.getContributionHtml(language),
      technologyHtml: this.data.technologies.map(getListItemTemplate).join(""),
      linksHtml: this.getLinksHtml(language)
    });
  }

  /**
   * The main project gets a big card. Small cards tilt on mouse move.
   * @returns CSS classes of the card.
   */
  private getCardClass(): string {
    if (this.data.isFeatured) {
      return "project project-featured";
    }
    return "project tilt-card";
  }

  /**
   * Returns the screenshot in a browser frame, or a placeholder.
   * The hover image gets an empty alt text, because it shows the same project.
   * @param language - "de" or "en".
   */
  private getImageHtml(language: Language): string {
    if (this.data.image === "") {
      return getProjectPlaceholderTemplate(this.data.title);
    }
    const altText = TRANSLATIONS[language].projectScreenshot + " " + this.data.title;
    let screensHtml = getProjectScreenTemplate(this.data.image, altText, "");
    if (this.data.hoverImage !== "") {
      screensHtml += getProjectScreenTemplate(this.data.hoverImage, "", "project-screen-hover");
    }
    return getProjectImageTemplate(screensHtml);
  }

  /**
   * @param language - "de" or "en".
   * @returns Team badge, or empty text if there is no team info.
   */
  private getTeamHtml(language: Language): string {
    if (this.data.team === null) {
      return "";
    }
    return getProjectTeamTemplate(this.data.team[language]);
  }

  /**
   * @param language - "de" or "en".
   * @returns The "My part" list, or empty text if there is none.
   */
  private getContributionHtml(language: Language): string {
    if (this.data.contributions === null) {
      return "";
    }
    const itemsHtml = this.data.contributions[language].map(getListItemTemplate).join("");
    const heading = TRANSLATIONS[language].projectContributions;
    return getProjectContributionsTemplate(heading, itemsHtml);
  }

  /**
   * Returns the buttons. The live button is only shown if there is a live link.
   * @param language - "de" or "en".
   */
  private getLinksHtml(language: Language): string {
    let linksHtml = "";
    if (this.data.liveUrl !== "") {
      linksHtml += getProjectLinkTemplate(this.data.liveUrl, TRANSLATIONS[language].projectLive, "button-filled");
    }
    linksHtml += getProjectLinkTemplate(this.data.githubUrl, "GitHub", "button-outline");
    return linksHtml;
  }
}
