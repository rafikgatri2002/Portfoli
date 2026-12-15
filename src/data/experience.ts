import type { LS, LSList } from "../i18n/types";

export interface Experience {
  role: LS;
  /** Company — language-neutral proper noun. */
  org: string;
  period: LS;
  location: LS;
  context?: LS;
  points: LSList;
  /** Language-neutral tech names. */
  tags?: string[];
}

// Reverse-chronological, matching the CV (Dec 2026)
export const experiences: Experience[] = [
  {
    role: {
      fr: "Stage de qualification à distance",
      en: "Remote qualification internship",
    },
    org: "KAMA CI",
    period: { fr: "Déc. 2026 – Févr. 2027", en: "Dec 2026 – Feb 2027" },
    location: { fr: "À distance, depuis Tunis", en: "Remote, from Tunis" },
    points: {
      fr: [
        "Extension de KAMA PRÉSENCE à KAMA GROUP, la plateforme qui doit relier toutes les entités KAMA en Côte d'Ivoire.",
        "Nouveau chantier : KAMA PROCESS, l'application complète issue de mon prototype de circuit de validation.",
      ],
      en: [
        "Extending KAMA PRÉSENCE to KAMA GROUP, the platform meant to connect every KAMA entity across Côte d'Ivoire.",
        "New workstream: KAMA PROCESS, the full application that grew out of my approval-workflow prototype.",
      ],
    },
    tags: ["FastAPI", "Angular", "MariaDB", "CI/CD"],
  },
  {
    role: {
      fr: "Stagiaire développeur full-stack & systèmes",
      en: "Full-stack & systems developer intern",
    },
    org: "KAMA CI",
    period: { fr: "Juil. 2026", en: "Jul 2026" },
    location: { fr: "Abidjan, Côte d'Ivoire", en: "Abidjan, Côte d'Ivoire" },
    context: {
      fr: "Direction des Systèmes d'Information (DSI)",
      en: "Information Systems Department (DSI)",
    },
    points: {
      fr: [
        "Application de pointage biométrique (FastAPI, Angular, MariaDB) reliée aux pointeuses à empreintes : retards, e-mails automatiques (Exchange, OAuth2), rapports Excel et PDF.",
        "Avant, les RH demandaient le bilan mensuel à l'équipe informatique (iVMS). Maintenant, elles le sortent elles-mêmes.",
        "Prototype d'une application de validation des demandes de matériel et de paiement (FastAPI, React) : circuit de validation à plusieurs niveaux, notifications, pièces jointes, export au format des documents officiels. KAMA a retenu l'idée, devenue le projet KAMA PROCESS.",
        "Mise en production avec GitHub Actions sur Windows Server (IIS, NSSM) et sur Microsoft Azure (Docker).",
        "Script PowerShell qui bloque les périphériques USB non autorisés sur les postes, avec supervision dans Zabbix.",
        "Passation complète à l'équipe informatique : dépôts, runners GitHub Actions et services de production.",
      ],
      en: [
        "Biometric attendance app (FastAPI, Angular, MariaDB) connected to the fingerprint terminals: late arrivals, automatic emails (Exchange, OAuth2), Excel and PDF reports.",
        "HR used to ask the IT team for the monthly report (iVMS). Now they produce it themselves.",
        "Prototype of a material-request and payment approval app (FastAPI, React): multi-level approval chain, notifications, attachments, export in the format of the official documents. KAMA adopted the idea, which became the KAMA PROCESS project.",
        "Deployed with GitHub Actions to Windows Server (IIS, NSSM) and Microsoft Azure (Docker).",
        "PowerShell script that blocks unauthorized USB devices on workstations, monitored in Zabbix.",
        "Full handover to the IT team: repositories, GitHub Actions runners and production services.",
      ],
    },
    tags: ["FastAPI", "Angular", "React", "MariaDB", "CI/CD", "Windows Server", "Azure", "PowerShell"],
  },
  {
    role: { fr: "Développeur Web Full-Stack", en: "Full-Stack Web Developer" },
    org: "Allence Tunisie",
    period: { fr: "Juil. 2025 – Fév. 2026", en: "Jul 2025 – Feb 2026" },
    location: { fr: "Tunis", en: "Tunis" },
    context: {
      fr: "Stage de fin de formation (BTP) d'un mois, puis en poste",
      en: "One-month end-of-studies internship (BTP), then employed",
    },
    points: {
      fr: [
        "Développé une application web de revue de code automatisée par IA (Angular · Python Chalice / AWS Lambda) : interfaces de gestion de projet, suivi des merge requests, intégration d'API REST, fonctions Lambda.",
        "Monté en compétences DevOps (CI/CD, Docker) en parallèle des livraisons.",
        "En parallèle, produit du contenu tech (tournage, montage vidéo) pour les réseaux sociaux de l'entreprise.",
      ],
      en: [
        "Built an AI automated code-review web app (Angular · Python Chalice / AWS Lambda): project management interfaces, merge-request tracking, REST API integration, Lambda functions.",
        "Grew DevOps skills (CI/CD, Docker) alongside delivery.",
        "In parallel, produced tech content (filming, video editing) for the company's social media.",
      ],
    },
    tags: ["Angular", "Python", "AWS Lambda", "Docker", "CI/CD"],
  },
  {
    role: { fr: "Développeur Mobile", en: "Mobile Developer" },
    org: "LOGIN Challenge",
    period: { fr: "Mai 2025", en: "May 2025" },
    location: { fr: "Client réel : Iberostar Hotels", en: "Real client: Iberostar Hotels" },
    points: {
      fr: [
        "Front-end mobile (React Native) : suivi du gaspillage alimentaire, room service avec gestion des allergies et fil social de partage de repas.",
        "Solution connectée reliée à un bracelet électronique et à un système de points de fidélité.",
      ],
      en: [
        "Mobile front end (React Native): food-waste tracking, room service with allergy management, and a meal-sharing social feed.",
        "Connected solution tied to an electronic wristband and a loyalty-points system.",
      ],
    },
    tags: ["React Native", "Mobile"],
  },
  {
    role: { fr: "Service Informatique — Stagiaire", en: "IT Department — Intern" },
    org: "SOTETEL",
    period: { fr: "Juil. 2024", en: "Jul 2024" },
    location: { fr: "Charguia, Tunis", en: "Charguia, Tunis" },
    points: {
      fr: ["Dépannage et maintenance du parc informatique de l'entreprise."],
      en: ["Troubleshooting and maintenance of the company's IT fleet."],
    },
    tags: ["IT Support", "Maintenance"],
  },
];

export interface Education {
  degree: LS;
  school: string;
  period: LS;
  location: LS;
  detail: LS;
}

export const education: Education[] = [
  {
    degree: { fr: "BTS Informatique de Gestion", en: "BTS in Business Computing (Informatique de Gestion)" },
    school: "Collège LaSalle",
    period: { fr: "Oct. 2025 – en cours", en: "Oct 2025 – present" },
    location: { fr: "Tunis", en: "Tunis" },
    detail: {
      fr: "Systèmes d'information, bases de données, programmation pour la gestion d'entreprise.",
      en: "Information systems, databases, programming for business management.",
    },
  },
  {
    degree: { fr: "BTP Informatique de Gestion", en: "BTP in Business Computing (Informatique de Gestion)" },
    school: "Collège LaSalle",
    period: { fr: "Oct. 2023 – juil. 2025", en: "Oct 2023 – Jul 2025" },
    location: { fr: "Tunis", en: "Tunis" },
    detail: {
      fr: "Diplôme obtenu après le stage de fin de formation chez Allence Tunisie.",
      en: "Completed with the end-of-studies internship at Allence Tunisie.",
    },
  },
];

export interface Certification {
  name: LS;
  issuer: string;
  date: LS;
}

export const certifications: Certification[] = [
  {
    name: {
      fr: "Télépilote de drone, catégorie Ouverte A1/A3",
      en: "Drone remote pilot, Open category A1/A3",
    },
    issuer: "DGAC (France)",
    date: { fr: "Déc. 2026 · valable jusqu'en 2031", en: "Dec 2026 · valid until 2031" },
  },
];
