import { Section } from "./ui/Section";
import { Reveal } from "./ui/Reveal";
import { experiences } from "../data/experience";
import { useLang } from "../i18n/LanguageProvider";
import { ui } from "../i18n/strings";

export function Experience() {
  const { t, tl } = useLang();

  return (
    <Section
      id="experience"
      title={t(ui.sections.experience.title)}
      intro={t(ui.sections.experience.intro)}
    >
      <ol className="relative border-l-2 border-line pl-6 sm:pl-8">
        {experiences.map((exp, i) => (
          <Reveal as="li" key={`${exp.org}-${exp.period.en}`} delay={i * 60} className="relative mb-9 last:mb-0">
            {/* Timeline node */}
            <span aria-hidden="true" className="absolute -left-[31px] top-2 h-3 w-3 rounded-full border-2 border-page bg-accent sm:-left-[39px]" />

            <div>
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="font-serif text-xl font-semibold text-ink">
                  {t(exp.role)}
                </h3>
                <span className="shrink-0 text-sm text-muted tabular-nums">
                  {t(exp.period)}
                </span>
              </div>

              <p className="mt-0.5 text-sm font-semibold text-accent">
                {exp.org}
                <span className="font-normal text-muted">
                  {" "}· {t(exp.location)}
                  {exp.context ? ` · ${t(exp.context)}` : ""}
                </span>
              </p>

              <ul className="mt-4 space-y-2">
                {tl(exp.points).map((point, j) => (
                  <li
                    key={j}
                    className="flex gap-2.5 text-sm leading-relaxed text-ink-soft text-pretty"
                  >
                    <span aria-hidden="true" className="mt-2 h-1 w-3 shrink-0 bg-line-strong" />
                    {point}
                  </li>
                ))}
              </ul>

              {exp.tags && (
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {exp.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-md bg-tint px-2 py-0.5 text-xs font-medium text-muted ring-1 ring-inset ring-line"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
