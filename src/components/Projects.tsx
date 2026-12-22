import { projects, projectsSection, type Project } from "@/content/portfolio";
import { ProjectDrawing } from "./ProjectDrawing";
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

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex flex-col gap-5">
      <ProjectDrawing name={project.drawing} label={project.drawingLabel} />
      <div className="flex flex-col gap-2">
        <h3 className="m-0 text-[28px] leading-[1.2] font-bold">
          {project.title}
        </h3>
        <p className="m-0 text-[18px] leading-[1.55] text-muted">
          {project.description}
        </p>
        <p className="m-0 text-[16px] leading-[1.5] text-muted">
          {project.tools}
        </p>
        <div className="flex flex-wrap gap-x-6">
          {project.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="inline-flex min-h-11 items-center text-[18px] font-semibold underline"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}
