import { profile, type Skills as SkillGroups } from "@/data/profile";
import { Section } from "./Section";
import { card } from "./styles";

const categories: Record<keyof SkillGroups, string> = {
  frontend: "Frontend",
  backend: "Backend",
  devops: "DevOps",
  tools: "Ferramentas",
};

export function Skills() {
  return (
    <Section id="habilidades" title="Habilidades">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {(Object.keys(categories) as (keyof SkillGroups)[]).map((key) => (
          <div key={key} className={card}>
            <h3 className="font-semibold">{categories[key]}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {profile.skills[key].map((skill) => (
                <li
                  key={skill}
                  className="rounded-full border border-slate-300 bg-white px-3 py-1 text-sm dark:border-slate-700 dark:bg-slate-950"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
