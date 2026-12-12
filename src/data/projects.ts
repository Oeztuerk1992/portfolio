import type { ProjectData } from "../types/types";

/**
 * All projects. Every project gets its own chapter on the page
 * and its own 3D shape.
 */
export const PROJECTS: ProjectData[] = [
  {
    id: "join",
    title: "Join",
    shape: "board",
    side: "right",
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
    id: "sharkie",
    title: "Sharkie",
    shape: "fish",
    side: "left",
    technologies: ["HTML", "CSS", "JavaScript", "Canvas", "OOP"],
    image: "img/projects/sharkie-gameplay.jpg",
    hoverImage: "img/projects/sharkie-boss.jpg",
    team: null,
    description: {
      de: "Jump-and-Run-Spiel in der Tiefsee auf einem Canvas. Münzen und Giftflaschen sammeln, Kugelfische und Quallen besiegen und am Ende den Wal schlagen. Aufgebaut mit Klassen und Vererbung, steuerbar per Tastatur und Touch-Buttons.",
      en: "Deep-sea jump and run game on a canvas. Collect coins and poison bottles, defeat puffer fish and jelly fish and finally beat the whale. Built with classes and inheritance, playable with keyboard and touch buttons."
    },
    contributions: null,
    liveUrl: "https://sinan-oeztuerk.developerakademie.net/sharkie/index.html",
    githubUrl: "https://github.com/Oeztuerk1992/sharkie"
  },
  {
    id: "bestell-app",
    title: "Bestell-App",
    shape: "burger",
    side: "right",
    technologies: ["HTML", "CSS", "JavaScript"],
    image: "img/projects/order-app-menu.jpg",
    hoverImage: "img/projects/order-app-basket.jpg",
    team: null,
    description: {
      de: "Lieferdienst-App mit Speisekarte und Warenkorb. Gerichte hinzufügen, Menge ändern und Gesamtpreis mit Lieferkosten sehen. Nach der Bestellung startet ein Countdown bis zur Lieferung. Auf dem Handy öffnet sich der Warenkorb als eigene Ansicht.",
      en: "Food delivery app with menu and basket. Add dishes, change the amount and see the total price with delivery costs. After ordering, a countdown to the delivery starts. On phones the basket opens as its own view."
    },
    contributions: null,
    liveUrl: "https://oeztuerk1992.github.io/order-App/",
    githubUrl: "https://github.com/Oeztuerk1992/order-App"
  }
];
