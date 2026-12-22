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
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  /** Short summary under your title. */
  summary:
    "Software engineer with 2+ years of experience building responsive, multilingual websites with Next.js, React, and Sitecore CMS. Skilled in turning Figma designs into production-ready interfaces using TypeScript, JavaScript, and Sass, and in integrating CMS content and APIs.",
  /**
   * Background photo behind the top of the page. To change it, put a file in
   * the public/ folder and set src to its path. The current one is a free
   * Unsplash photo (Unsplash license, no credit needed):
   * https://images.unsplash.com/photo-1517694712202-14dd9538aa97
   */
  photo: {
    src: "/hero-software.jpg",
  },
  primaryButton: { label: "See my projects", href: "#projects" },
  /** The CV file is public/Michael_Samy_CV.pdf; replace that file to update it. */
  cvButton: {
    label: "Download CV",
    href: "/Michael_Samy_CV.pdf",
    download: "Michael_Samy_CV.pdf",
  },
  linkedinButton: {
    label: "LinkedIn",
    href: "https://linkedin.com/in/michael-samy-28a4651bb",
  },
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
  text: "For the past two years, I have been working as a software engineer at OneBank, building websites with Next.js, Tailwind CSS and Sitecore CMS.",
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

export const contact = {
  heading: "Find me here",
  links: [
    {
      label: "LinkedIn",
      value: "Michael Samy",
      href: "https://linkedin.com/in/michael-samy-28a4651bb",
    },
    {
      label: "GitHub",
      value: "MichaelSamy10",
      href: "https://github.com/MichaelSamy10?tab=repositories",
    },
    {
      label: "Email",
      value: "michaelsamy196@gmail.com",
      href: "mailto:michaelsamy196@gmail.com",
    },
  ],
};
