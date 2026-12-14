import { Section } from "./ui/Section";
import { Reveal } from "./ui/Reveal";
import { skillGroups, type SkillItem } from "../data/skills";
import { useLang } from "../i18n/LanguageProvider";
import { ui } from "../i18n/strings";

export function Skills() {
  const { t } = useLang();
  const resolve = (item: SkillItem) => (typeof item === "string" ? item : t(item));
  const lead = skillGroups.find((g) => g.lead);
  const rest = skillGroups.filter((g) => !g.lead);

  return (
    <Section
      id="skills"
      title={t(ui.sections.skills.title)}
      intro={t(ui.sections.skills.intro)}
    >
      <Reveal>
        {/* The lead group sits in the sidebar's navy, the one emphasis in this section */}
        {lead && (
          <div data-surface="side" className="rounded-lg bg-side p-6 text-side-ink sm:p-8">
            <h3 className="font-serif text-xl font-semibold">{t(lead.title)}</h3>
            <ul className="mt-4 grid gap-x-8 gap-y-2 sm:grid-cols-2">
              {lead.items.map((item) => {
                const label = resolve(item);
                return (
                  <li key={label} className="flex items-baseline gap-3 text-base text-side-ink">
                    <span aria-hidden="true" className="h-px w-4 shrink-0 translate-y-[-0.3em] bg-side-muted" />
                    {label}
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        <dl className="mt-4 divide-y divide-line border-b border-line">
          {rest.map((group) => (
            <div key={group.title.en} className="grid gap-2 py-5 sm:grid-cols-[13rem_1fr] sm:gap-8">
              <dt className="text-sm font-semibold text-ink">{t(group.title)}</dt>
              <dd>
                <ul className="flex flex-wrap gap-x-1 gap-y-1.5 text-base text-ink-soft">
                  {group.items.map((item, i) => {
                    const label = resolve(item);
                    return (
                      <li key={label}>
                        {label}
                        {i < group.items.length - 1 && (
                          <span aria-hidden="true" className="text-line-strong">
                            {" "}/
                          </span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </Section>
  );
}
