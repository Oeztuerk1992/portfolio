import type { ProjectData } from "../types/types";

/**
 * All projects shown in the projects section.
 * The project with isFeatured: true is shown as a big card.
 */
export const PROJECTS: ProjectData[] = [
  {
    title: "Join",
    category: "firebase",
    isFeatured: true,
    technologies: ["HTML", "CSS", "JavaScript", "Firebase", "Git"],
    image: "img/projects/join-board.jpg",
    hoverImage: "img/projects/join-contacts.jpg",
    team: {
      de: "Teamprojekt · 3 Personen",
      en: "Team project · 3 people"
    },
    description: {
      de: "Kanban-Tool zur Projektplanung. Aufgaben anlegen, Kontakten zuweisen und per Drag & Drop von „To do“ bis „Done“ verschieben. Ohne Framework, Daten in Firebase.",
      en: "Kanban tool for project planning. Create tasks, assign them to contacts and move them from “To do” to “Done” by drag & drop. No framework, data stored in Firebase."
    },
    contributions: {
      de: [
        "Kontaktseite: Liste, animierte Detailansicht, Overlays mit Formularprüfung",
        "Sidebar und Header mit Benutzermenü",
        "Mentor-Feedback umgesetzt: Responsive bis 320px, Touch auf Tablets, Login-Weiterleitung",
        "Clean Code: max. 14 Zeilen pro Funktion, JSDoc für jede Funktion"
      ],
      en: [
        "Contacts page: list, animated detail view, overlays with form validation",
        "Sidebar and header with user menu",
        "Mentor feedback: responsive down to 320px, touch on tablets, login redirect",
        "Clean code: max. 14 lines per function, JSDoc for every function"
      ]
    },
    liveUrl: "https://oeztuerk1992.github.io/Join-Project/",
    githubUrl: "https://github.com/Oeztuerk1992/Join-Project"
  },
  {
    title: "Pokédex",
    category: "api",
    isFeatured: false,
    technologies: ["HTML", "CSS", "JavaScript", "REST-API"],
    // TODO: Add a screenshot (img/projects/pokedex.jpg) and the live link.
    image: "",
    hoverImage: "",
    team: null,
    description: {
      de: "Pokémon-Daten werden aus einer API geladen und als Karten angezeigt.",
      en: "Pokémon data is loaded from an API and shown as cards."
    },
    contributions: null,
    liveUrl: "",
    githubUrl: "https://github.com/Oeztuerk1992/Pokedex"
  }
];
