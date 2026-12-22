import Image from "next/image";
import { hero } from "@/content/portfolio";

/**
 * Full-bleed photo behind the top of the page, under a navy overlay that is
 * darkest behind the text (left) and lets the photo show through on the right.
 * Its parent must be `relative`.
 */
export function HeroBackground() {
  return (
    <div aria-hidden="true" className="absolute inset-0 -z-10">
      <Image
        src={hero.photo.src}
        alt=""
        fill
        preload
        sizes="100vw"
        className="object-cover object-[70%_center]"
      />
      <div className="absolute inset-0 bg-ink/85 min-[1049px]:bg-transparent min-[1049px]:bg-linear-to-r min-[1049px]:from-ink min-[1049px]:from-25% min-[1049px]:via-ink/85 min-[1049px]:via-50% min-[1049px]:to-ink/30" />
    </div>
  );
}
