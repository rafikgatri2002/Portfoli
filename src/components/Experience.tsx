import { Section } from "./ui/Section";
import { Reveal } from "./ui/Reveal";
import { experiences, education, certifications } from "../data/experience";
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

      <Reveal>
        <h3 className="mt-14 font-serif text-2xl font-semibold text-ink">
          {t(ui.sections.education.title)}
        </h3>
        <ul className="mt-5 space-y-5">
          {education.map((ed) => (
            <li key={t(ed.degree)}>
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <p className="font-semibold text-ink">{t(ed.degree)}</p>
                <span className="shrink-0 text-sm text-muted tabular-nums">{t(ed.period)}</span>
              </div>
              <p className="mt-0.5 text-sm font-semibold text-accent">
                {ed.school}
                <span className="font-normal text-muted"> · {t(ed.location)}</span>
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft text-pretty">{t(ed.detail)}</p>
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal>
        <h3 className="mt-12 font-serif text-2xl font-semibold text-ink">
          {t(ui.sections.certifications.title)}
        </h3>
        <ul className="mt-5 space-y-4">
          {certifications.map((c) => (
            <li
              key={c.issuer + t(c.date)}
              className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between"
            >
              <p className="font-semibold text-ink">
                {t(c.name)}
                <span className="font-normal text-muted"> · {c.issuer}</span>
              </p>
              <span className="shrink-0 text-sm text-muted tabular-nums">{t(c.date)}</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
