import { useLang } from "../i18n/LanguageProvider";
import { ui } from "../i18n/strings";
import { toggleClass } from "./ThemeToggle";

export function LanguageToggle({ surface = "page" }: { surface?: "side" | "page" }) {
  const { lang, toggleLang, t } = useLang();
  const target = lang === "fr" ? "en" : "fr";
  const label = target === "en" ? t(ui.language.toEn) : t(ui.language.toFr);
  const off = surface === "side" ? "text-side-muted" : "text-muted";

  return (
    <button
      type="button"
      onClick={toggleLang}
      // Accessible name starts with the visible text so voice-control users can say "FR EN"
      aria-label={`FR / EN, ${label}`}
      title={label}
      className={`inline-flex h-9 items-center gap-1 rounded-md border px-2.5 text-xs transition-colors ${toggleClass(surface)}`}
    >
      <span className={lang === "fr" ? "font-semibold" : off}>FR</span>
      <span className={off} aria-hidden="true">/</span>
      <span className={lang === "en" ? "font-semibold" : off}>EN</span>
    </button>
  );
}
