// All the text, projects and links on the site live in this file.
// Replace the [bracket] placeholders and the "#..." links with your own.

export type Link = {
  label: string;
  href: string;
};

export type ProjectDrawing =
  | "shop"
  | "dashboard"
  | "phone-app"
  | "chat"
  | "map"
  | "form";

export type Project = {
  title: string;
  description: string;
  tools: string;
  /** Which placeholder drawing to show, and its text for screen readers. */
  drawing: ProjectDrawing;
  drawingLabel: string;
  links: Link[];
};

export type Skill = {
  label: string;
  /** Highlighted skills get the dark navy pill. */
  highlight?: boolean;
};

export const site = {
  title: "Michael Samy, software engineer",
  name: "Michael Samy",
  role: "Software engineer",
};

export const nav: Link[] = [
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "CV", href: "#cv" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  intro: "I build websites and web apps with Next.js and Tailwind CSS.",
  primaryButton: { label: "See my projects", href: "#projects" },
  cvButton: { label: "Download CV", href: "#cv" },
  linkedinButton: { label: "LinkedIn", href: "#contact" },
};

export const projectsSection = {
  heading: "Projects",
};

export const projects: Project[] = [
  {
    title: "[Project 1]",
    description: "[What it does and who it is for, in one line]",
    tools: "[Tools you used]",
    drawing: "shop",
    drawingLabel: "Placeholder drawing of an online shop",
    links: [
      { label: "Live site", href: "#projects" },
      { label: "Code", href: "#projects" },
    ],
  },
  {
    title: "[Project 2]",
    description: "[What it does and who it is for, in one line]",
    tools: "[Tools you used]",
    drawing: "dashboard",
    drawingLabel: "Placeholder drawing of a dashboard",
    links: [
      { label: "Live site", href: "#projects" },
      { label: "Code", href: "#projects" },
    ],
  },
  {
    title: "[Project 3]",
    description: "[What it does and who it is for, in one line]",
    tools: "[Tools you used]",
    drawing: "phone-app",
    drawingLabel: "Placeholder drawing of a phone app",
    links: [
      { label: "Live site", href: "#projects" },
      { label: "Code", href: "#projects" },
    ],
  },
  {
    title: "[Project 4]",
    description: "[What it does and who it is for, in one line]",
    tools: "[Tools you used]",
    drawing: "chat",
    drawingLabel: "Placeholder drawing of a chat",
    links: [
      { label: "Live site", href: "#projects" },
      { label: "Code", href: "#projects" },
    ],
  },
  {
    title: "[Project 5]",
    description: "[What it does and who it is for, in one line]",
    tools: "[Tools you used]",
    drawing: "map",
    drawingLabel: "Placeholder drawing of a map",
    links: [
      { label: "Live site", href: "#projects" },
      { label: "Code", href: "#projects" },
    ],
  },
  {
    title: "[Project 6]",
    description: "[What it does and who it is for, in one line]",
    tools: "[Tools you used]",
    drawing: "form",
    drawingLabel: "Placeholder drawing of a form",
    links: [
      { label: "Live site", href: "#projects" },
      { label: "Code", href: "#projects" },
    ],
  },
];

export const about = {
  heading: "About me",
  text: "[Two or three sentences about you: where you work, what you like building, and what you want to do next]",
  skillsHeading: "What I work with",
  skills: [
    { label: "Next.js", highlight: true },
    { label: "Tailwind CSS", highlight: true },
    { label: "[Skill]" },
    { label: "[Skill]" },
    { label: "[Skill]" },
    { label: "[Skill]" },
    { label: "[Skill]" },
    { label: "[Skill]" },
  ] as Skill[],
};

export const cv = {
  heading: "My CV",
  text: "Experience, education and skills on one PDF, ready to save or print.",
  downloadButton: { label: "Download CV", href: "#cv" },
  openButton: { label: "Open in browser", href: "#cv" },
};

export const contact = {
  heading: "Find me here",
  links: [
    { label: "LinkedIn", value: "[Your LinkedIn link]", href: "#contact" },
    { label: "GitHub", value: "[Your GitHub link]", href: "#contact" },
    { label: "Email", value: "[Your email]", href: "#contact" },
  ],
};
