/**
 * HTML templates for the project cards.
 * Only markup here, no logic. The Project class decides what goes in.
 */

/** All prepared parts of one project card. */
export interface ProjectCardContent {
  cardClass: string;
  title: string;
  imageHtml: string;
  teamHtml: string;
  description: string;
  contributionHtml: string;
  technologyHtml: string;
  linksHtml: string;
}

/**
 * Returns the HTML for one project card.
 * @param content - All prepared parts of the card.
 */
export function getProjectCardTemplate(content: ProjectCardContent): string {
  return `
    <article class="${content.cardClass}">
      ${content.imageHtml}
      <div class="project-body">
        ${content.teamHtml}
        <h3 class="project-title">${content.title}</h3>
        <p class="project-description">${content.description}</p>
        ${content.contributionHtml}
        <ul class="project-tags">${content.technologyHtml}</ul>
        <div class="project-links">${content.linksHtml}</div>
      </div>
    </article>
  `;
}

/**
 * Returns a browser window frame around the screenshots.
 * @param screensHtml - One or two screenshot images.
 */
export function getProjectImageTemplate(screensHtml: string): string {
  return `
    <div class="project-image">
      <div class="browser-bar" aria-hidden="true">
        <span></span>
        <span></span>
        <span></span>
      </div>
      <div class="project-screens">${screensHtml}</div>
    </div>
  `;
}

/**
 * Returns one screenshot image.
 * @param imagePath - Path to the image.
 * @param altText - Text for screen readers. Empty for decorative images.
 * @param extraClass - Extra CSS class, or empty text.
 */
export function getProjectScreenTemplate(imagePath: string, altText: string, extraClass: string): string {
  return `<img src="${imagePath}" alt="${altText}" class="project-screen ${extraClass}" width="1200" height="750" loading="lazy">`;
}

/**
 * Returns a placeholder for projects without a screenshot.
 * @param title - Project name shown in the box.
 */
export function getProjectPlaceholderTemplate(title: string): string {
  return `<div class="project-placeholder" aria-hidden="true">${title}</div>`;
}

/**
 * Returns the small team badge.
 * @param teamText - For example "Team project · 3 people".
 */
export function getProjectTeamTemplate(teamText: string): string {
  return `<span class="project-team">${teamText}</span>`;
}

/**
 * Returns the "My part" block.
 * @param heading - Heading in the current language.
 * @param itemsHtml - All list items.
 */
export function getProjectContributionsTemplate(heading: string, itemsHtml: string): string {
  return `
    <div class="project-contributions">
      <h4>${heading}</h4>
      <ul>${itemsHtml}</ul>
    </div>
  `;
}

/**
 * Returns one list item. Used for contributions and technology tags.
 * @param text - Text of the item.
 */
export function getListItemTemplate(text: string): string {
  return `<li>${text}</li>`;
}

/**
 * Returns one link button that opens in a new tab.
 * @param url - Link target.
 * @param text - Button text.
 * @param styleClass - "button-filled" or "button-outline".
 */
export function getProjectLinkTemplate(url: string, text: string, styleClass: string): string {
  return `<a href="${url}" class="button ${styleClass} button-small" target="_blank" rel="noopener">${text}</a>`;
}
