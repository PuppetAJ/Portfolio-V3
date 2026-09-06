"use client";

import { useEffect, useState } from "react";
import { FiMoon, FiSun } from "react-icons/fi";
import HeroClock from "./HeroClock.jsx";
import { SOCIAL_LINKS } from "../lib/socials.jsx";
import { subscribeTheme, toggleTheme } from "../lib/theme.js";
import { useActiveSection } from "../lib/useActiveSection.js";
import { cn } from "../lib/utils.js";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "./ui/sheet.jsx";

const sectionLinks = [
  { label: "Home", href: "#landing", id: "landing" },
  { label: "About", href: "#about", id: "about" },
  { label: "Work", href: "#projects", id: "projects" },
  { label: "Contact", href: "#contact", id: "contact" },
];

/**
 * Docked = in-hero, no extra frame.
 * Undocked = bordered floating bar (scroll, or hamburger / <800px).
 * @param {{ className?: string }} [props]
 */
export default function Navbar(props) {
  const { className = "" } = props ?? {};
  const [undocked, setUndocked] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [light, setLight] = useState(false);
  const activeId = useActiveSection();

  useEffect(() => {
    const sync = () => {
      setUndocked(window.scrollY > 48 || window.innerWidth < 800);
    };
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, []);

  useEffect(() => subscribeTheme(setLight), []);

  return (
    <div
      className={cn(
        "site-nav-root pointer-events-none fixed inset-x-0 top-0",
        className,
      )}
    >
      <header
        className={cn(
          "site-nav site-nav--hero pointer-events-auto",
          undocked && "is-compact",
        )}
      >
          <div className="site-nav__inner">
            <div className="site-nav__start">
              <a href="#landing" className="site-nav__brand cursor-target">
                <span className="site-nav__mark">AJ</span>
                <span className="site-nav__identity hidden min-[381px]:flex min-[381px]:flex-col">
                  <span className="site-nav__name">Adrian Jimenez</span>
                  <span className="site-nav__role">Full-Stack Engineer</span>
                </span>
              </a>

              <span
                className="site-nav__rule site-nav__rule--links hidden min-[800px]:block"
                aria-hidden="true"
              />
            </div>

            <nav
              className="site-nav__links hidden min-[800px]:flex"
              aria-label="Primary"
            >
              {sectionLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "site-nav__link cursor-target",
                    activeId === link.id && "is-active",
                  )}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="site-nav__end">
              <span className="site-nav__rule block" aria-hidden="true" />

              <div className="site-nav__meta">
                <HeroClock className="hidden min-[560px]:inline" />
                <button
                  type="button"
                  className="site-theme-toggle cursor-target"
                  aria-label={light ? "Switch to dark theme" : "Switch to light theme"}
                  aria-pressed={light}
                  onClick={(event) => setLight(toggleTheme(event))}
                >
                  <FiSun className="site-theme-toggle__sun" aria-hidden="true" />
                  <FiMoon className="site-theme-toggle__moon" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="site-nav__menu-btn relative z-10 cursor-target inline-flex min-[800px]:hidden"
                  aria-label="Menu"
                  aria-expanded={menuOpen}
                  onClick={() => setMenuOpen(true)}
                >
                    <span className="sr-only">Menu</span>
                    <span className="flex w-4 flex-col gap-1.5" aria-hidden="true">
                      <span
                        className={cn(
                          "h-px w-full bg-current transition-transform",
                          menuOpen && "translate-y-[3.5px] rotate-45",
                        )}
                      />
                      <span
                        className={cn(
                          "h-px w-full bg-current transition-opacity",
                          menuOpen && "opacity-0",
                        )}
                      />
                      <span
                        className={cn(
                          "h-px w-full bg-current transition-transform",
                          menuOpen && "-translate-y-[3.5px] -rotate-45",
                        )}
                      />
                    </span>
                  </button>
                </div>
            </div>
          </div>
      </header>

      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetContent side="left" className="site-nav-sheet">
          <SheetHeader>
            <SheetTitle>Menu</SheetTitle>
            <SheetDescription>Jump to a section</SheetDescription>
          </SheetHeader>
          <nav className="site-nav-sheet__links" aria-label="Mobile">
            {sectionLinks.map((link) => (
              <SheetClose asChild key={link.href}>
                <a
                  href={link.href}
                  className={cn(
                    "site-nav-sheet__link cursor-target",
                    activeId === link.id && "is-active",
                  )}
                >
                  {link.label}
                </a>
              </SheetClose>
            ))}
          </nav>
          <ul className="site-nav-sheet__socials">
            {SOCIAL_LINKS.map(({ href, label, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={href.startsWith("mailto:") ? undefined : "noreferrer"}
                  className="site-nav-sheet__soc cursor-target"
                >
                  <Icon aria-hidden="true" />
                  <span>{label}</span>
                </a>
              </li>
            ))}
          </ul>
        </SheetContent>
      </Sheet>
    </div>
  );
}
