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
   * to its path, e.g. "/projects/moly-by-tina.png". Best as a full-width
   * browser screenshot, about 2.1:1 (e.g. 1920 × 912); other shapes are
   * trimmed to fit. File names are case-sensitive on the live site.
   * alt describes the screenshot for screen readers.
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

/** Icons available for the contact links. */
export type ContactIcon = "linkedin" | "github" | "email";

export type ContactLink = Link & {
  value: string;
  icon: ContactIcon;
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
    title: "Moly by Tina website",
    description:
      "A product catalog website where customers can browse products and view the details of each one.",
    tools: ["Next.js", "TypeScript", "Tailwind CSS", "Pages CMS", "zod"],
    image: {
      src: "/projects/moly-by-tina.png",
      alt: "Screenshot of the Moly by Tina app website",
    },
    placeholder: "shop",
    liveSite: "https://moly-app.vercel.app/",
  },
  {
    title: "Exam website",
    description:
      "A website that allows users to take exams and view their results, with a login page",
    tools: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Shadcn UI",
      "React Query",
      "Zod",
      "React Hook Form",
      "next-intl",
      "next-auth",
    ],
    image: {
      src: "/projects/exam-app.png",
      alt: "Screenshot of the Exam app website",
    },
    placeholder: "dashboard",
    liveSite: "https://exam-app-nu-six.vercel.app/login",
  },
  {
    title: "Rose website",
    description:
      "An E-commerce website that allows users to browse and purchase products.",
    tools: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Shadcn UI",
      "React Query",
      "Zod",
      "React Hook Form",
      "next-intl",
      "next-auth",
    ],
    image: {
      src: "/projects/rose-app.png",
      alt: "Screenshot of the Rose app website",
    },
    placeholder: "phone-app",
    liveSite: "https://rose-app-theta.vercel.app/en/login",
  },
  {
    title: "Ecommerce website (Daily wear)",
    description:
      "An E-commerce website that allows users to browse and purchase products.",
    tools: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Prisma",
      "PostgreSQL",
      "Zod",
      "next-intl",
      "React Email",
      "Resend",
      "Vitest",
      "Playwright",
    ],
    image: {
      src: "/projects/Daily-wear.png",
      alt: "Screenshot of the Daily wear website",
    },
    placeholder: "phone-app",
    liveSite: "https://dailywear.vercel.app",
  },
];

export const about = {
  heading: "About me",
  text: "For the past two years, I have been working as a software engineer at OneBank, building websites with Next.js, Tailwind CSS and Sitecore CMS.",
  skillsHeading: "Skills",
  skills: [
    { label: "Next.js", highlight: true },
    { label: "React.js", highlight: true },
    { label: "Node.js" },
    { label: "HTML" },
    { label: "CSS" },
    { label: "JavaScript" },
    { label: "TypeScript", highlight: true },
    { label: "Sass" },
    { label: "Bootstrap" },
    { label: "Tailwind CSS", highlight: true },
    { label: "Sitecore CMS", highlight: true },
    { label: "next-intl" },
    { label: "NextAuth" },
    { label: "Shadcn UI" },
    { label: "Material UI" },
    { label: "Git" },
    { label: "Jira" },
    { label: "Figma" },
  ] as Skill[],
};

export const contact = {
  heading: "Find me here",
  links: [
    {
      label: "LinkedIn",
      value: "Michael Samy",
      href: "https://linkedin.com/in/michael-samy-28a4651bb",
      icon: "linkedin",
    },
    {
      label: "GitHub",
      value: "MichaelSamy10",
      href: "https://github.com/MichaelSamy10?tab=repositories",
      icon: "github",
    },
    {
      label: "Email",
      value: "michaelsamy196@gmail.com",
      href: "mailto:michaelsamy196@gmail.com",
      icon: "email",
    },
  ] as ContactLink[],
};
