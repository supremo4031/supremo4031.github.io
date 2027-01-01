export type SectionId = "home" | "about" | "experience" | "skills" | "competitive" | "education" | "contact";

export type NavItem = { id: SectionId; label: string };

export const NAV_ITEMS: NavItem[] = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "competitive", label: "Competitive" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" }
];
