import { about } from "@/content/portfolio";
import { Container, SectionHeading, autoGrid } from "./ui";

export function About() {
  return (
    <section id="about" className="bg-mist">
      <Container
        className={`${autoGrid} gap-x-16 gap-y-12 py-[clamp(64px,8vw,112px)]`}
      >
        <div className="flex flex-col gap-6">
          <SectionHeading>{about.heading}</SectionHeading>
          <p className="m-0 max-w-[560px] text-[22px] leading-[1.5]">
            {about.text}
          </p>
        </div>
        <div className="flex flex-col gap-5">
          <h3 className="m-0 text-[28px] leading-[1.2] font-bold">
            {about.skillsHeading}
          </h3>
          <ul className="m-0 flex list-none flex-wrap gap-3 p-0 text-[20px] font-semibold">
            {about.skills.map((skill, i) => (
              <li
                key={i}
                className={`rounded-xl px-5 py-3 ${
                  skill.highlight ? "bg-ink text-white" : "bg-white text-ink"
                }`}
              >
                {skill.label}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
