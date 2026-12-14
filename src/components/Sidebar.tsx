import { ThemeToggle } from "./ThemeToggle";
import { LanguageToggle } from "./LanguageToggle";
import { navLinks, sectionIds } from "./navLinks";
import { useActiveSection } from "../hooks/useActiveSection";
import { DownloadIcon, GithubIcon, LinkedinIcon, MailIcon, PhoneIcon, PinIcon } from "./ui/icons";
import { profile } from "../data/profile";
import { useLang } from "../i18n/LanguageProvider";
import { ui } from "../i18n/strings";

const { contact } = profile;

/** Name, title, availability: the top of the CV header band. */
function Identity({ compact = false }: { compact?: boolean }) {
  const { t } = useLang();
  return (
    <div className={compact ? "flex items-center gap-5" : ""}>
      <img
        src="/rafik-gatri.jpg"
        alt="Rafik Gatri"
        width={760}
        height={1140}
        className={`rounded-md object-cover object-top ring-1 ring-side-line ${
          compact ? "h-24 w-20 shrink-0" : "aspect-[4/5] w-24"
        }`}
        loading="eager"
        fetchPriority="high"
      />
      <div className={compact ? "" : "mt-5"}>
        <p className="font-serif text-[1.75rem] font-semibold leading-tight text-side-ink">
          {profile.name}
        </p>
        <p className="mt-1 text-sm text-side-muted">{t(profile.title)}</p>
        <p className="mt-3 inline-flex items-center gap-2 text-sm text-side-ink">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-emerald-400" />
          {t(profile.availability)}
        </p>
      </div>
    </div>
  );
}

/** Email, phone, GitHub, LinkedIn, location: the CV's contact column. */
function ContactList() {
  const { t } = useLang();
  const row =
    "flex items-center gap-3 py-1 text-sm text-side-muted transition-colors hover:text-side-ink";
  return (
    <ul aria-label={t(ui.sidebar.contactLabel)} className="space-y-1">
      <li>
        <a href={`mailto:${contact.email}`} className={`${row} break-all`}>
          <MailIcon />
          {contact.email}
        </a>
      </li>
      <li>
        <a href={`tel:${contact.phoneHref}`} className={row}>
          <PhoneIcon />
          {contact.phone}
        </a>
      </li>
      <li>
        <a href={contact.github} target="_blank" rel="noopener noreferrer" className={row}>
          <GithubIcon />
          {contact.githubLabel}
        </a>
      </li>
      <li>
        <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className={row}>
          <LinkedinIcon />
          {t(contact.linkedinLabel)}
        </a>
      </li>
      <li className="flex items-center gap-3 py-1 text-sm text-side-muted">
        <PinIcon />
        {t(profile.location)}
      </li>
    </ul>
  );
}

function CvButton({ full = false }: { full?: boolean }) {
  const { t } = useLang();
  return (
    <a
      href={profile.cvPath}
      download={profile.cvFileName}
      className={`inline-flex items-center justify-center gap-2 rounded-md bg-side-ink px-4 py-2.5 text-sm font-semibold text-side transition-opacity hover:opacity-90 ${
        full ? "w-full" : ""
      }`}
    >
      <DownloadIcon />
      {t(ui.downloadCv)}
    </a>
  );
}

/** Desktop: fixed navy column on the left, like the CV's header band. */
export function Sidebar() {
  const { t } = useLang();
  const active = useActiveSection(sectionIds);

  return (
    <aside
      data-surface="side"
      className="fixed inset-y-0 left-0 z-40 hidden w-80 flex-col overflow-y-auto bg-side px-9 py-8 lg:flex"
    >
      {/* Language and theme first, so a first-time visitor sees them without scrolling */}
      <div className="-mt-1 mb-5 flex items-center justify-end gap-2">
        <LanguageToggle surface="side" />
        <ThemeToggle surface="side" />
      </div>

      <a href="#home" className="block rounded-md">
        <Identity />
      </a>

      <nav aria-label={t(ui.sidebar.navLabel)} className="mt-7 border-t border-side-line pt-5">
        <ul className="space-y-0.5">
          {navLinks.map((l) => {
            const isActive = active === l.href.slice(1);
            return (
              <li key={l.href}>
                <a
                  href={l.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative block py-1 pl-4 text-[0.95rem] transition-colors ${
                    isActive
                      ? "font-semibold text-side-ink"
                      : "text-side-muted hover:text-side-ink"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-1/2 h-4 w-0.5 -translate-y-1/2 bg-side-ink transition-opacity ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  />
                  {t(ui.nav[l.key])}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="mt-6 border-t border-side-line pt-5">
        <ContactList />
      </div>

      <div className="mt-auto pt-6">
        <CvButton full />
      </div>
    </aside>
  );
}

/** Mobile and tablet: the same band, in the page flow under the top bar. */
export function MobileIdentity() {
  return (
    <div data-surface="side" className="bg-side px-5 pb-8 pt-6 sm:px-8 lg:hidden">
      <Identity compact />
      <div className="mt-6 border-t border-side-line pt-5">
        <ContactList />
      </div>
      <div className="mt-6">
        <CvButton />
      </div>
    </div>
  );
}
