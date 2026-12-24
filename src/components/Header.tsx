import { hero, site } from "@/content/portfolio";
import { HeroBackground } from "./HeroBackground";
import { Button, Container, DownloadIcon, LinkedInIcon } from "./ui";

export function Header() {
  // pt-[84px] leaves room for the fixed Navbar (44px links + 2 × 20px).
  return (
    <header
      id="home"
      className="relative isolate overflow-hidden bg-ink pt-[84px] text-white"
    >
      <HeroBackground />

      <Container className="pt-[clamp(48px,7vw,104px)] pb-[clamp(64px,9vw,136px)]">
        <div className="flex flex-col items-start gap-6">
          <h1 className="m-0 text-[clamp(64px,9.4vw,136px)] leading-[0.9] font-extrabold tracking-normal min-[1049px]:whitespace-nowrap">
            {site.name}
          </h1>
          <p className="m-0 text-[clamp(28px,3vw,42px)] leading-[1.15] font-semibold tracking-[-0.015em]">
            {site.role}
          </p>
          <p className="m-0 max-w-[760px] text-[20px] leading-[1.5]">
            {hero.summary}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button href={hero.primaryButton.href} variant="solid-light">
              {hero.primaryButton.label}
            </Button>
            <Button
              href={hero.cvButton.href}
              download={hero.cvButton.download}
              variant="outline-light"
              icon={<DownloadIcon />}
            >
              {hero.cvButton.label}
            </Button>
            <Button
              href={hero.linkedinButton.href}
              variant="outline-light"
              icon={<LinkedInIcon />}
            >
              {hero.linkedinButton.label}
            </Button>
          </div>
        </div>
      </Container>
    </header>
  );
}
