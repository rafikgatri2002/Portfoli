import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

interface SectionProps {
  id: string;
  title: string;
  intro?: string;
  children: ReactNode;
  className?: string;
}

/** Content column shared by the hero and every section, to the right of the sidebar. */
export const contentColumn = "mx-auto w-full max-w-[60rem] px-5 sm:px-8 lg:px-14";

/** Section shell: a hairline above, a serif heading, an optional intro. */
export function Section({ id, title, intro, children, className = "" }: SectionProps) {
  return (
    <section id={id} className={`border-t border-line py-16 sm:py-24 ${className}`}>
      <div className={contentColumn}>
        <Reveal>
          <div className="mb-10 max-w-2xl">
            <h2 className="font-serif text-3xl font-semibold leading-tight text-balance text-ink sm:text-[2.5rem]">
              {title}
            </h2>
            {intro && (
              <p className="mt-4 text-base leading-relaxed text-ink-soft text-pretty sm:text-lg">
                {intro}
              </p>
            )}
          </div>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
