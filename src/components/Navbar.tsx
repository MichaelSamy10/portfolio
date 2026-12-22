"use client";

import { useEffect, useState } from "react";
import { nav } from "@/content/portfolio";
import { Container } from "./ui";

/**
 * Menu pinned to the top of the screen. See-through with white links over the
 * photo at the top of the page; white with navy links once the page is scrolled.
 */
export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <div
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300 ${
        scrolled
          ? "bg-white shadow-[0_1px_0_var(--color-cloud)]"
          : "bg-transparent"
      }`}
    >
      <Container
        as="nav"
        aria-label="Main"
        className="flex flex-wrap items-center gap-x-8 gap-y-1 py-5 text-[18px] font-semibold"
      >
        {nav.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className={`inline-flex min-h-11 items-center no-underline transition-colors duration-300 ${
              scrolled ? "text-ink" : "text-white"
            }`}
          >
            {link.label}
          </a>
        ))}
      </Container>
    </div>
  );
}
