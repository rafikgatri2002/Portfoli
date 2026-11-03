import type { LS } from "../i18n/types";

/** A skill is either a language-neutral tech name, or a localized phrase. */
export type SkillItem = string | LS;

export interface SkillGroup {
  title: LS;
  /** The lead group — rendered with extra emphasis (my actual edge). */
  lead?: boolean;
  items: SkillItem[];
}

/**
 * Honest framing: I don't claim deep expertise in every tool. My edge is
 * shipping fast and end-to-end with AI in the loop; underneath is a solid,
 * versatile working knowledge across the stack. Groups are ordered by how
 * close each sits to that strength.
 */
export const skillGroups: SkillGroup[] = [
  {
    title: { fr: "Là où je fais la différence", en: "Where I'm strongest" },
    lead: true,
    items: [
      { fr: "IA générative & prompt engineering", en: "Generative AI & prompt engineering" },
      { fr: "Livraison de bout en bout", en: "End-to-end delivery" },
      { fr: "Choisir le bon outil pour la tâche", en: "Picking the right tool for the job" },
      { fr: "Mise en production (CI/CD)", en: "Shipping to production (CI/CD)" },
    ],
  },
  {
    title: { fr: "Je construis avec", en: "I build with" },
    items: [
      "React",
      "React Native",
      "Angular",
      "Python (FastAPI)",
      "Node.js",
      "JavaScript / TypeScript",
    ],
  },
  {
    title: { fr: "Données", en: "Data" },
    items: ["SQL", "MariaDB", "PostgreSQL", "MongoDB"],
  },
  {
    title: { fr: "Cloud & DevOps", en: "Cloud & DevOps" },
    items: [
      "Docker",
      "CI/CD (GitHub Actions)",
      "Microsoft Azure",
      "AWS",
      "Windows Server",
      "IIS",
    ],
  },
  {
    title: { fr: "Systèmes & Réseau", en: "Systems & Network" },
    items: [
      { fr: "Admin. Windows Server", en: "Windows Server admin" },
      "VMware ESXi",
      "DNS",
      "Zabbix",
      "PowerShell",
      { fr: "Sécurité des postes", en: "Endpoint security" },
    ],
  },
  {
    title: { fr: "Méthodes & outils", en: "Methods & tools" },
    items: ["Git", { fr: "API REST", en: "REST API" }, "OAuth2 / Exchange"],
  },
  {
    title: { fr: "Notions", en: "Also familiar with" },
    items: ["C++", "VB"],
  },
];
