// All the text, projects and links on the site live in this file.
// Replace the [bracket] placeholders and the "#..." links with your own.

export type Link = {
  label: string;
  href: string;
};

/** Placeholder drawings, shown on a card until it has a screenshot. */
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
  /** Each tool is shown as its own tag. */
  tools: string[];
  /**
   * Screenshot of the project. Put the file in public/projects/ and set src
   * to its path, e.g. "/projects/moly-by-tina.png". Best at 16:10 (e.g.
   * 1600 × 1000). alt describes the screenshot for screen readers.
   */
  image: { src: string; alt: string };
  /** Drawing shown while image.src is empty. */
  placeholder: ProjectDrawing;
  /**
   * Address of the live website, e.g. "https://moly-app.vercel.app/". Clicking
   * the project image opens it. Leave it empty ("") for no link.
   */
  liveSite: string;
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
    title: "Moly by Tina app",
    description:
      "A product catalog website where customers can browse products and view the details of each one.",
    tools: ["Next.js", "TypeScript", "Tailwind CSS", "Pages CMS"],
    image: {
      src: "",
      alt: "Screenshot of the Moly by Tina app website",
    },
    placeholder: "shop",
    liveSite: "https://moly-app.vercel.app/",
  },
  {
    title: "[Project 2]",
    description: "[What it does and who it is for, in one line]",
    tools: ["[Tool]", "[Tool]", "[Tool]"],
    image: {
      src: "",
      alt: "[What the screenshot shows]",
    },
    placeholder: "dashboard",
    liveSite: "",
  },
  {
    title: "[Project 3]",
    description: "[What it does and who it is for, in one line]",
    tools: ["[Tool]", "[Tool]", "[Tool]"],
    image: {
      src: "",
      alt: "[What the screenshot shows]",
    },
    placeholder: "phone-app",
    liveSite: "",
  },
  {
    title: "[Project 4]",
    description: "[What it does and who it is for, in one line]",
    tools: ["[Tool]", "[Tool]", "[Tool]"],
    image: {
      src: "",
      alt: "[What the screenshot shows]",
    },
    placeholder: "chat",
    liveSite: "",
  },
  {
    title: "[Project 5]",
    description: "[What it does and who it is for, in one line]",
    tools: ["[Tool]", "[Tool]", "[Tool]"],
    image: {
      src: "",
      alt: "[What the screenshot shows]",
    },
    placeholder: "map",
    liveSite: "",
  },
  {
    title: "[Project 6]",
    description: "[What it does and who it is for, in one line]",
    tools: ["[Tool]", "[Tool]", "[Tool]"],
    image: {
      src: "",
      alt: "[What the screenshot shows]",
    },
    placeholder: "form",
    liveSite: "",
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
