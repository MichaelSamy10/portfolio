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

const buttonVariants: Record<ButtonVariant, string> = {
  solid: "bg-ink text-white",
  outline: "border-2 border-ink text-ink",
  "solid-light": "bg-white text-ink",
  "outline-light": "border-2 border-white text-white",
};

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
      className={`box-border inline-flex min-h-[52px] items-center gap-2.5 rounded-xl px-6 text-[18px] font-semibold no-underline ${buttonVariants[variant]}`}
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
