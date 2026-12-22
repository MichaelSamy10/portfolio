import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import { hero, site } from "@/content/portfolio";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  axes: ["opsz"],
});

export const metadata: Metadata = {
  title: site.title,
  description: hero.intro,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={bricolage.variable}>
      <body className="m-0 font-sans">{children}</body>
    </html>
  );
}
