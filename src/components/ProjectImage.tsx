import Image from "next/image";
import type { Project } from "@/content/portfolio";
import { ProjectDrawing, projectFrame } from "./ProjectDrawing";
import { externalLinkProps } from "./ui";

/**
 * The project's screenshot, or its placeholder drawing until it has one.
 * With a live site, the image is the link to it, marked by an arrow badge.
 */
export function ProjectImage({ project }: { project: Project }) {
  const picture = project.image.src ? (
    <div
      className={`relative w-full overflow-hidden rounded-[20px] bg-cloud ${projectFrame}`}
    >
      <Image
        src={project.image.src}
        // Inside the link, the link label describes it; otherwise use alt.
        alt={project.liveSite ? "" : project.image.alt}
        fill
        sizes="(min-width: 1049px) 620px, 100vw"
        className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
      />
    </div>
  ) : (
    <ProjectDrawing name={project.placeholder} />
  );

  if (!project.liveSite) return picture;

  return (
    <a
      href={project.liveSite}
      {...externalLinkProps(project.liveSite)}
      aria-label={`${project.title}, visit live site (opens in a new tab)`}
      className="group relative block rounded-[20px] transition-opacity duration-300 hover:opacity-90"
    >
      {picture}
      <span
        aria-hidden="true"
        className="absolute top-4 right-4 inline-flex size-11 items-center justify-center rounded-full bg-white text-ink shadow-md transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M7 17L17 7M8 7h9v9" />
        </svg>
      </span>
    </a>
  );
}
