import { Section } from "./ui/Section";
import { Reveal } from "./ui/Reveal";
import { profile } from "../data/profile";
import { useLang } from "../i18n/LanguageProvider";
import { ui } from "../i18n/strings";

export function About() {
  const { t, tl } = useLang();

  return (
    <Section
      id="about"
      title={t(ui.sections.about.title)}
    >
      <div className="grid gap-10 lg:grid-cols-[1.7fr_1fr] lg:gap-14">
        <Reveal>
          <div className="max-w-[65ch] space-y-4 text-lg leading-relaxed text-ink-soft text-pretty">
            {tl(profile.bio).map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={100}>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-6 border-t border-line pt-6 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0">
            {ui.about.highlights.map((h) => (
              <div key={h.value.en} className="flex flex-col-reverse">
                <dt className="mt-1 text-sm text-muted">{t(h.label)}</dt>
                <dd className="font-serif text-xl font-semibold leading-snug text-ink">{t(h.value)}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  );
}
