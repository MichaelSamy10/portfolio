import { hero, nav, site } from "@/content/portfolio";
import { HeroDrawing } from "./HeroDrawing";
import { Button, Container, DownloadIcon, autoGrid } from "./ui";

export function Header() {
  return (
    <header className="bg-mist">
      <Container
        as="nav"
        aria-label="Main"
        className="flex flex-wrap items-center gap-x-8 gap-y-1 py-5 text-[18px] font-semibold"
      >
        {nav.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="inline-flex min-h-11 items-center text-ink no-underline"
          >
            {link.label}
          </a>
        ))}
      </Container>

      <Container
        className={`${autoGrid} items-center gap-x-16 gap-y-12 pt-[clamp(24px,4vw,56px)] pb-[clamp(48px,7vw,104px)]`}
      >
        <div className="flex flex-col items-start gap-6">
          <h1 className="m-0 text-[clamp(64px,9.4vw,136px)] leading-[0.9] font-extrabold tracking-[-0.045em]">
            {site.name}
          </h1>
          <p className="m-0 text-[clamp(28px,3vw,42px)] leading-[1.15] font-semibold tracking-[-0.015em]">
            {site.role}
          </p>
          <p className="m-0 max-w-[460px] text-[20px] leading-[1.5]">
            {hero.intro}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button href={hero.primaryButton.href} variant="solid">
              {hero.primaryButton.label}
            </Button>
            <Button
              href={hero.cvButton.href}
              variant="outline"
              icon={<DownloadIcon />}
            >
              {hero.cvButton.label}
            </Button>
            <Button href={hero.linkedinButton.href} variant="outline">
              {hero.linkedinButton.label}
            </Button>
          </div>
        </div>
        <HeroDrawing />
      </Container>
    </header>
  );
}
