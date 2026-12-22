import { cv, site } from "@/content/portfolio";
import { Button, Container, DownloadIcon, SectionHeading, autoGrid } from "./ui";

export function Cv() {
  return (
    <section id="cv" className="bg-ink text-white">
      <Container
        className={`${autoGrid} items-center gap-x-16 gap-y-12 pt-[clamp(64px,8vw,112px)]`}
      >
        <div className="flex flex-col items-start gap-6 pb-[clamp(0px,6vw,96px)]">
          <SectionHeading>{cv.heading}</SectionHeading>
          <p className="m-0 max-w-[460px] text-[20px] leading-[1.5]">{cv.text}</p>
          <div className="flex flex-wrap gap-3">
            <Button
              href={cv.downloadButton.href}
              variant="solid-light"
              icon={<DownloadIcon />}
            >
              {cv.downloadButton.label}
            </Button>
            <Button href={cv.openButton.href} variant="outline-light">
              {cv.openButton.label}
            </Button>
          </div>
        </div>
        <CvPreview />
      </Container>
    </section>
  );
}

/** Decorative top half of a CV page, rising from the bottom of the section. */
function CvPreview() {
  const heading = "h-4 rounded-[5px] bg-sky";
  const line = "h-2.5 rounded-[5px] bg-cloud";
  return (
    <div
      aria-hidden="true"
      className="mx-auto box-border flex w-full max-w-[480px] flex-col gap-3.5 self-end rounded-t-2xl bg-white p-[clamp(24px,3vw,44px)] pb-8 text-ink"
    >
      <div className="text-[30px] leading-[1.1] font-extrabold tracking-[-0.02em]">
        {site.name}
      </div>
      <div className="pb-3 text-[17px] font-semibold">{site.role}</div>
      <div className={`${heading} w-[34%]`} />
      <div className={`${line} w-full`} />
      <div className={`${line} w-[92%]`} />
      <div className={`${line} w-[70%]`} />
      <div className="h-2" />
      <div className={`${heading} w-[28%]`} />
      <div className={`${line} w-full`} />
      <div className={`${line} w-[84%]`} />
      <div className={`${line} w-[96%]`} />
    </div>
  );
}
