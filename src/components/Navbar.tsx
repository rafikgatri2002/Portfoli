import { useEffect, useRef, useState } from "react";
import { ThemeToggle } from "./ThemeToggle";
import { LanguageToggle } from "./LanguageToggle";
import { navLinks, sectionIds } from "./navLinks";
import { useActiveSection } from "../hooks/useActiveSection";
import { profile } from "../data/profile";
import { useLang } from "../i18n/LanguageProvider";
import { ui } from "../i18n/strings";

/** Mobile and tablet top bar. On desktop the sidebar carries the navigation. */
export function Navbar() {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const active = useActiveSection(sectionIds);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const firstMenuLinkRef = useRef<HTMLAnchorElement | null>(null);

  // Mobile menu: move focus to the first link on open; Escape closes and returns focus to the button
  useEffect(() => {
    if (!open) return;
    firstMenuLinkRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header data-surface="side" className="sticky top-0 z-50 bg-side lg:hidden">
      <nav
        aria-label={t(ui.sidebar.navLabel)}
        className="flex h-14 items-center justify-between border-b border-side-line px-5 sm:px-8"
      >
        <a href="#home" className="rounded-md font-serif text-lg font-semibold text-side-ink">
          {profile.name}
        </a>

        <div className="flex items-center gap-2">
          <LanguageToggle surface="side" />
          <ThemeToggle surface="side" />
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? t(ui.menu.close) : t(ui.menu.open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-side-line text-side-ink transition-colors hover:bg-side-raised"
          >
            {open ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M3 12h18M3 6h18M3 18h18" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-b border-side-line bg-side">
          <ul className="flex flex-col px-3 py-3 sm:px-6">
            {navLinks.map((l, i) => {
              const isActive = active === l.href.slice(1);
              return (
                <li key={l.href}>
                  <a
                    ref={i === 0 ? firstMenuLinkRef : undefined}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    aria-current={isActive ? "location" : undefined}
                    className={`block rounded-md px-3 py-3 text-base transition-colors hover:bg-side-raised ${
                      isActive ? "font-semibold text-side-ink" : "text-side-muted"
                    }`}
                  >
                    {t(ui.nav[l.key])}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}
