"use client";

import { useEffect, useRef, useState } from "react";
import { nav } from "@/content/portfolio";
import { Container } from "./ui";

/**
 * Menu pinned to the top of the screen. See-through with white links over the
 * photo at the top of the page; white with navy links once the page is scrolled.
 * Below 768px (md) the links move into a drawer that slides in from the right.
 */
export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const drawer = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  // While the drawer is open: stop the page scrolling behind it, close it on
  // Escape, keep Tab inside it, and close it if the screen grows past md.
  useEffect(() => {
    if (!open) return;

    const button = menuButton.current;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab" || !drawer.current) return;
      const focusable = drawer.current.querySelectorAll<HTMLElement>("a, button");
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const desktop = window.matchMedia("(min-width: 768px)");
    const onResize = () => desktop.matches && setOpen(false);

    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onResize);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onResize);
      button?.focus({ preventScroll: true });
    };
  }, [open]);

  return (
    <>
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
          className="flex items-center justify-end py-5 text-[18px] font-semibold md:justify-start"
        >
          <div className="hidden flex-wrap items-center gap-x-8 gap-y-1 md:flex">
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
          </div>

          <button
            ref={menuButton}
            type="button"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(true)}
            className={`-mr-2.5 inline-flex size-11 cursor-pointer items-center justify-center rounded-xl transition-colors duration-300 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-azure md:hidden ${
              scrolled ? "text-ink" : "text-white"
            }`}
          >
            <MenuIcon />
          </button>
        </Container>
      </div>

      {/* Drawer for small screens. `inert` keeps it out of the tab order and
          away from screen readers while it is closed. */}
      <div
        className={`fixed inset-0 z-[60] md:hidden ${open ? "" : "pointer-events-none"}`}
        inert={!open}
      >
        <div
          aria-hidden="true"
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-ink/50 transition-opacity duration-300 ${
            open ? "opacity-100" : "opacity-0"
          }`}
        />
        <div
          ref={drawer}
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className={`absolute inset-y-0 right-0 flex w-[min(320px,85vw)] flex-col bg-white px-6 pb-8 transition-[translate,box-shadow] duration-300 ease-out motion-reduce:transition-none ${
            open ? "translate-x-0 shadow-2xl" : "translate-x-full shadow-none"
          }`}
        >
          <div className="flex h-[84px] items-center justify-end">
            <button
              ref={closeButton}
              type="button"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              className="-mr-2.5 inline-flex size-11 cursor-pointer items-center justify-center rounded-xl text-ink focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-azure"
            >
              <CloseIcon />
            </button>
          </div>
          <nav aria-label="Main menu" className="flex flex-col">
            {nav.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex min-h-14 items-center border-b border-cloud text-[24px] font-bold text-ink no-underline"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </>
  );
}

function MenuIcon() {
  return (
    <svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}
