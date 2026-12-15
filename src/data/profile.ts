import type { LS, LSList } from "../i18n/types";

export interface Profile {
  name: string;
  title: LS;
  location: LS;
  availability: LS;
  /** One-line pitch (hero headline). */
  pitch: LS;
  /** Technical one-liner under the pitch — language-neutral tech names. */
  stackLine: string;
  /** Short bio (About). */
  bio: LSList;
  contact: {
    email: string;
    phone: string;
    phoneHref: string;
    github: string;
    githubLabel: string;
    linkedin: string;
    linkedinLabel: LS;
  };
  cvPath: string;
  cvFileName: string;
}

export const profile: Profile = {
  name: "Rafik Gatri",
  title: {
    fr: "Développeur full-stack",
    en: "Full-Stack Developer",
  },
  location: {
    fr: "Tunis, Tunisie",
    en: "Tunis, Tunisia",
  },
  availability: {
    fr: "Disponible · PFE, freelance & temps partiel",
    en: "Available · final-year internship, freelance & part-time",
  },

  // One-line pitch (hero)
  pitch: {
    fr: "Je construis des applications de gestion en FastAPI, Angular et React, et je les mets moi-même en production.",
    en: "I build management apps with FastAPI, Angular and React, and I take them to production myself.",
  },

  stackLine: "Python/FastAPI · Angular · React & React Native · Node.js",

  // Short bio (About, 3–4 lines) — adapted from the CV « Profil »
  bio: {
    fr: [
      "Développeur full-stack, étudiant en BTS Informatique de Gestion au Collège LaSalle à Tunis.",
      "Je construis des applications de gestion de bout en bout et je les mène jusqu'à la production — pipelines CI/CD, Windows Server et cloud (Azure / AWS).",
      "À l'aise sur toute la stack : Angular, React & React Native côté front, Python/FastAPI et Node.js côté back, avec des bases SQL et NoSQL.",
      "Mon application de pointage biométrique sert au service RH du siège de KAMA CI. Je cherche un PFE et des missions freelance ou à temps partiel.",
    ],
    en: [
      "Full-stack developer, studying for a BTS Informatique de Gestion at Collège LaSalle in Tunis.",
      "I build end-to-end management applications and take them all the way to production — CI/CD pipelines, Windows Server, and cloud (Azure / AWS).",
      "Comfortable across the whole stack: Angular, React & React Native on the front, Python/FastAPI and Node.js on the back, with SQL and NoSQL databases.",
      "My biometric attendance app is used by HR at the KAMA CI head office. I'm looking for a final-year internship and freelance or part-time work.",
    ],
  },

  contact: {
    email: "rafik.gatri.2002@gmail.com",
    phone: "+216 54 035 246",
    phoneHref: "+21654035246",
    github: "https://github.com/rafikgatri2002",
    githubLabel: "github.com/rafikgatri2002",
    linkedin: "https://www.linkedin.com/in/rafikgatri2002",
    linkedinLabel: { fr: "linkedin.com/in/rafikgatri2002", en: "linkedin.com/in/rafikgatri2002" },
  },

  // CV lives in /public; stays in French on purpose
  cvPath: "/cv-rafik-gatri.pdf",
  cvFileName: "CV-Rafik-Gatri.pdf",
};
