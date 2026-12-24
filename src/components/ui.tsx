import type { ComponentProps, ReactNode } from "react";

/** The 1280px column with fluid side padding that every section sits in. */
export function Container({
  as: Tag = "div",
  className = "",
  ...props
}: ComponentProps<"div"> & { as?: "div" | "nav" | "section" }) {
  return (
    <Tag
      className={`mx-auto box-content max-w-[1280px] px-[clamp(20px,5vw,80px)] ${className}`}
      {...props}
    />
  );
}

/** Links to other websites open in a new tab. */
export function externalLinkProps(href: string) {
  return /^https?:\/\//.test(href)
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};
}

/** Two columns side by side once each can be 440px wide; stacked below that. */
export const autoGrid =
  "grid grid-cols-[repeat(auto-fit,minmax(min(100%,440px),1fr))]";

export function SectionHeading({ children }: { children: ReactNode }) {
  return (
    <h2 className="m-0 text-[clamp(38px,5vw,68px)] leading-[1.05] font-extrabold tracking-[-0.03em]">
      {children}
    </h2>
  );
}

type ButtonVariant = "solid" | "outline" | "solid-light" | "outline-light";

/** Colours per variant, including the hover colour. */
const buttonVariants: Record<ButtonVariant, string> = {
  solid: "bg-ink text-white hover:bg-ink/90",
  outline: "border-2 border-ink text-ink hover:bg-ink hover:text-white",
  "solid-light": "bg-white text-ink hover:bg-mist",
  "outline-light":
    "border-2 border-white text-white hover:bg-white hover:text-ink",
};

/**
 * Shared button look. px-4 on phones keeps "Download CV" and "LinkedIn" side
 * by side down to 375px wide. On hover the button lifts 2px with a shadow
 * (the lift is skipped for visitors who prefer reduced motion). It starts
 * after 0.1s and eases over 0.3s.
 */
const buttonBase =
  "box-border inline-flex min-h-[52px] items-center gap-2.5 rounded-xl px-4 text-[18px] font-semibold no-underline transition-[background-color,color,translate,box-shadow] delay-100 duration-300 ease-out hover:-translate-y-0.5 hover:shadow-lg hover:shadow-ink/25 active:translate-y-0 motion-reduce:hover:translate-y-0 sm:px-6";

export function Button({
  href,
  variant,
  download,
  icon,
  children,
}: {
  href: string;
  variant: ButtonVariant;
  /** File name to save as; makes the link download instead of open. */
  download?: string;
  icon?: ReactNode;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      {...externalLinkProps(href)}
      download={download}
      className={`${buttonBase} ${buttonVariants[variant]}`}
    >
      {icon}
      {children}
    </a>
  );
}

export function DownloadIcon() {
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 4v11M7 11l5 5 5-5M5 20h14" />
    </svg>
  );
}

/** LinkedIn's "in" logo, in the button's text colour. */
export function LinkedInIcon() {
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}
