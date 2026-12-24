import { projects, projectsSection, type Project } from "@/content/portfolio";
import { ProjectImage } from "./ProjectImage";
import { Container, SectionHeading, autoGrid } from "./ui";

export function Projects() {
  return (
    <Container
      as="section"
      id="projects"
      className="flex flex-col gap-[clamp(32px,4vw,56px)] py-[clamp(64px,8vw,120px)]"
    >
      <SectionHeading>{projectsSection.heading}</SectionHeading>
      <div
        className={`${autoGrid} gap-x-[clamp(24px,3vw,40px)] gap-y-[clamp(48px,5vw,72px)]`}
      >
        {projects.map((project, i) => (
          <ProjectCard key={i} project={project} />
        ))}
      </div>
    </Container>
  );
}

/**
 * Cards in a grid row stretch to the same height, and the tools are pushed to
 * the bottom (mt-auto), so tags line up across a row however long each
 * description is.
 */
function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex h-full flex-col gap-5">
      <ProjectImage project={project} />
      <div className="flex flex-1 flex-col gap-2">
        <h3 className="m-0 text-[28px] leading-[1.2] font-bold">
          {project.title}
        </h3>
        <p className="m-0 text-[18px] leading-[1.55] text-muted">
          {project.description}
        </p>
        <ul
          aria-label="Tools used"
          className="m-0 mt-auto flex list-none flex-wrap gap-2 p-0 pt-2"
        >
          {project.tools.map((tool, i) => (
            <li
              key={i}
              className="rounded-lg border border-cloud bg-mist px-3 py-1.5 text-[15px] leading-none whitespace-nowrap font-semibold text-ink"
            >
              {tool}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
