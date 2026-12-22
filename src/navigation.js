// Sections of the home page that can be reached via the app bar / mobile menu.
// `id` must match the id attribute of the section in home_page.vue.
export const sections = [
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "stats", label: "Stats" },
  { id: "contact", label: "Contact" },
];

export const scrollToSection = (id) =>
  document.getElementById(id)?.scrollIntoView();
