/**
 * HTML templates for the project chapters.
 * Only markup here, no logic. The Project class decides what goes in.
 */

/** All prepared parts of one project panel. */
export interface ProjectPanelContent {
  label: string;
  title: string;
  description: string;
  contributionHtml: string;
  technologyHtml: string;
  imageHtml: string;
  linksHtml: string;
}

/**
 * Returns the empty chapter of one project. Its content is filled in later.
 * @param id - For example "join".
 * @param shape - Name of the 3D shape.
 * @param side - Side of the 3D shape.
 * @param panelClass - "panel-left" or "panel-right".
 */
export function getProjectChapterTemplate(id: string, shape: string, side: string, panelClass: string): string {
  return `
    <section class="chapter chapter-project" id="project-${id}" data-shape="${shape}" data-side="${side}" aria-labelledby="title-${id}">
      <div class="chapter-inner ${panelClass} reveal" id="panel-${id}"></div>
    </section>
  `;
}

/**
 * Returns the glass panel with all texts of one project.
 * @param id - For example "join". Used for the title id.
 * @param content - All prepared parts.
 */
export function getProjectPanelTemplate(id: string, content: ProjectPanelContent): string {
  return `
    <article class="glass project-panel">
      <p class="mono-label"><span class="label-dot"></span>${content.label}</p>
      <h3 class="chapter-title project-title" id="title-${id}">${content.title}</h3>
      <p class="project-description">${content.description}</p>
      ${content.contributionHtml}
      <ul class="project-tags mono">${content.technologyHtml}</ul>
      ${content.imageHtml}
      <div class="button-row">${content.linksHtml}</div>
    </article>
  `;
}

/**
 * Returns one link in the index menu.
 * @param id - For example "join".
 * @param number - For example "04".
 * @param title - Project name.
 */
export function getProjectNavTemplate(id: string, number: string, title: string): string {
  return `<li><a href="#project-${id}" class="nav-link nav-link-project"><span class="nav-number mono">${number}</span><span>${title}</span></a></li>`;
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
 * Returns the "My part" block.
 * @param heading - Heading in the current language.
 * @param itemsHtml - All list items.
 */
export function getProjectContributionsTemplate(heading: string, itemsHtml: string): string {
  return `
    <div class="project-contributions">
      <h4 class="mono">${heading}</h4>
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
  return `<a href="${url}" class="button ${styleClass}" target="_blank" rel="noopener">${text} ↗</a>`;
}
