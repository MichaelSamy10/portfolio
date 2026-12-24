import { contact, type ContactIcon } from "@/content/portfolio";
import {
  Container,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  SectionHeading,
  autoGrid,
  externalLinkProps,
} from "./ui";

const icons: Record<ContactIcon, typeof LinkedInIcon> = {
  linkedin: LinkedInIcon,
  github: GitHubIcon,
  email: MailIcon,
};

export function Contact() {
  return (
    <section id="contact" className="bg-white">
      <Container
        className={`${autoGrid} gap-x-16 gap-y-10 py-[clamp(64px,8vw,112px)]`}
      >
        <SectionHeading>{contact.heading}</SectionHeading>
        <ul className="m-0 list-none border-b-2 border-ink p-0">
          {contact.links.map((link) => {
            const Icon = icons[link.icon];
            return (
              <li key={link.label} className="border-t-2 border-ink">
                <a
                  href={link.href}
                  {...externalLinkProps(link.href)}
                  className="box-border flex min-h-[84px] flex-wrap items-center justify-between gap-x-4 gap-y-1 sm:gap-x-6 py-3 text-ink no-underline"
                >
                  <span className="flex items-center gap-3 sm:gap-4 text-[clamp(28px,3vw,40px)] leading-[1.2] font-bold">
                    <Icon size={32} />
                    {link.label}
                  </span>
                  <span className="text-[15px] underline underline-offset-4 sm:text-[18px]">
                    {link.value}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
