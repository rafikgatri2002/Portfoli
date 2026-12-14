export const navLinks = [
  { href: "#about", key: "about" },
  { href: "#skills", key: "skills" },
  { href: "#projects", key: "projects" },
  { href: "#experience", key: "experience" },
  { href: "#contact", key: "contact" },
] as const;

export const sectionIds = ["home", ...navLinks.map((l) => l.href.slice(1))] as const;
