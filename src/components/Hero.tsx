import { MobileIdentity } from "./Sidebar";
import { contentColumn } from "./ui/Section";
import { profile } from "../data/profile";
import { useLang } from "../i18n/LanguageProvider";
import { ui } from "../i18n/strings";

export function Hero() {
  const { t } = useLang();

  const spec: { label: string; value: string }[] = [
    { label: t(ui.hero.spec.status), value: t(ui.hero.statusValue) },
    { label: t(ui.hero.spec.focus), value: t(ui.hero.focusValue) },
    { label: t(ui.hero.spec.stack), value: profile.stackLine },
  ];

  return (
    <section id="home">
      {/* Below desktop, the sidebar's identity block opens the page */}
      <MobileIdentity />

      <div className={`${contentColumn} animate-fade-up pb-16 pt-12 sm:pb-24 sm:pt-16 lg:pt-28`}>
        <h1 className="max-w-[22ch] font-serif text-[2.1rem] font-semibold leading-[1.1] text-balance text-ink sm:text-5xl lg:text-[3.5rem]">
          {t(profile.pitch)}
        </h1>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href="#projects"
            className="inline-flex items-center justify-center rounded-md bg-accent px-5 py-3 text-base font-semibold text-on-accent transition-colors hover:bg-accent-hover"
          >
            {t(ui.hero.viewProjects)}
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-md border border-line-strong px-5 py-3 text-base font-semibold text-ink transition-colors hover:bg-tint"
          >
            {t(ui.hero.getInTouch)}
          </a>
        </div>

        <dl className="mt-14 grid gap-6 border-t border-line pt-6 sm:grid-cols-3">
          {spec.map((row) => (
            <div key={row.label}>
              <dt className="text-sm text-muted">{row.label}</dt>
              <dd className="mt-1 text-base font-medium text-ink text-pretty">{row.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
