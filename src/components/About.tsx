import { profile } from "@/data/profile";
import { Section } from "./Section";

export function About() {
  return (
    <Section id="sobre" title="Sobre mim">
      <div className="max-w-3xl space-y-4 text-lg leading-8 text-slate-600 dark:text-slate-300">
        {profile.about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </Section>
  );
}
