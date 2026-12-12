import { TRANSLATIONS } from "../data/translations";
import {
  getListItemTemplate,
  getProjectChapterTemplate,
  getProjectContributionsTemplate,
  getProjectImageTemplate,
  getProjectLinkTemplate,
  getProjectNavTemplate,
  getProjectPanelTemplate,
  getProjectScreenTemplate
} from "../templates/project-templates";
import type { Language, ProjectData } from "../types/types";

/**
 * One project of the portfolio. It knows how its chapter looks.
 */
export class Project {
  private data: ProjectData;
  private number: string;

  /**
   * @param data - Project data from projects.ts.
   * @param number - Position in the index, e.g. "04".
   */
  constructor(data: ProjectData, number: string) {
    this.data = data;
    this.number = number;
  }

  /**
   * @returns The id of the panel that holds the texts, e.g. "panel-join".
   */
  getPanelId(): string {
    return "panel-" + this.data.id;
  }

  /**
   * Returns the empty chapter. The text stands opposite of the 3D shape.
   */
  getChapterHtml(): string {
    const panelClass = this.data.side === "left" ? "panel-right" : "panel-left";
    return getProjectChapterTemplate(this.data.id, this.data.shape, this.data.side, panelClass);
  }

  /**
   * @returns The link of this project in the index menu.
   */
  getNavHtml(): string {
    return getProjectNavTemplate(this.data.id, this.number, this.data.title);
  }

  /**
   * Prepares all parts and returns the HTML of the glass panel.
   * @param language - "de" or "en".
   */
  getPanelHtml(language: Language): string {
    return getProjectPanelTemplate(this.data.id, {
      label: this.getLabel(language),
      title: this.data.title,
      description: this.data.description[language],
      contributionHtml: this.getContributionHtml(language),
      technologyHtml: this.data.technologies.map(getListItemTemplate).join(""),
      imageHtml: this.getImageHtml(language),
      linksHtml: this.getLinksHtml(language)
    });
  }

  /**
   * @param language - "de" or "en".
   * @returns For example "Projekt 04 · Teamprojekt · 3 Personen".
   */
  private getLabel(language: Language): string {
    const texts = TRANSLATIONS[language];
    const teamText = this.data.team === null ? texts.projectSolo : this.data.team[language];
    return texts.projectChapter + " " + this.number + " · " + teamText;
  }

  /**
   * Returns the screenshot in a browser frame, or nothing.
   * The hover image gets an empty alt text, because it shows the same project.
   * @param language - "de" or "en".
   */
  private getImageHtml(language: Language): string {
    if (this.data.image === "") {
      return "";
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
