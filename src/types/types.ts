/** The two languages of the page. */
export type Language = "de" | "en";

/** A text that exists in both languages. */
export type LocalizedText = Record<Language, string>;

/** A list of texts that exists in both languages. */
export type LocalizedList = Record<Language, string[]>;

/** Shapes the 3D particles can form. One per part of the page. */
export type ShapeName = "sphere" | "helix" | "galaxy" | "board" | "fish" | "burger" | "tree";

/** Where the particle shape stands on big screens. */
export type ShapeSide = "left" | "right" | "center";

/** Category of a project. The filter buttons use these values. */
export type ProjectCategory = "webapp" | "game";

/** Value of a filter button: one category or "all". */
export type ProjectFilter = ProjectCategory | "all";

/** All data of one project, as written in projects.ts. */
export interface ProjectData {
  /** Name of the project. */
  title: string;
  /** Used by the filter. */
  category: ProjectCategory;
  /** True for the main project. It gets a big card. */
  isFeatured: boolean;
  /** Technologies used in the project. */
  technologies: string[];
  /** Screenshot path. Empty text if there is none yet. */
  image: string;
  /** Second screenshot shown on hover. Empty text if none. */
  hoverImage: string;
  /** Short team info, or null for solo projects. */
  team: LocalizedText | null;
  /** Short description in both languages. */
  description: LocalizedText;
  /** What I built myself, or null. */
  contributions: LocalizedList | null;
  /** Link to the live version. Empty text hides the button. */
  liveUrl: string;
  /** Link to the GitHub repository. */
  githubUrl: string;
}
