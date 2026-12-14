import { contentColumn } from "./ui/Section";
import { profile } from "../data/profile";
import { useLang } from "../i18n/LanguageProvider";
import { ui } from "../i18n/strings";

export function Footer() {
  const { t } = useLang();
  const year = new Date().getFullYear();
  const link = "py-1.5 text-muted transition-colors hover:text-ink";

  return (
    <footer className="border-t border-line bg-tint">
      <div className={`${contentColumn} flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between`}>
        <p className="text-sm text-muted tabular-nums">
          © {year} {profile.name}
        </p>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm">
          <a href={profile.contact.github} target="_blank" rel="noopener noreferrer" className={link}>
            {t(ui.footer.github)}
          </a>
          <a href={profile.contact.linkedin} target="_blank" rel="noopener noreferrer" className={link}>
            {t(ui.contact.labels.linkedin)}
          </a>
          <a href={`mailto:${profile.contact.email}`} className={link}>
            {t(ui.footer.email)}
          </a>
          <a href={profile.cvPath} download={profile.cvFileName} className={link}>
            {t(ui.cvShort)}
          </a>
          <a href="#home" className={`inline-flex items-center gap-1 ${link}`}>
            {t(ui.footer.top)}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m18 15-6-6-6 6" />
            </svg>
          </a>
        </div>
      </div>
      <p className={`${contentColumn} pb-6 text-xs text-muted`}>{t(ui.footer.builtWith)}</p>
    </footer>
  );
}
