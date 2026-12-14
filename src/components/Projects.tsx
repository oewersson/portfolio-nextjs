import Image from "next/image";
import { profile } from "@/data/profile";
import { Section } from "./Section";
import { card, focusRing } from "./styles";

const linkStyle = `rounded font-semibold text-indigo-700 hover:underline dark:text-indigo-300 ${focusRing}`;

export function Projects() {
  return (
    <Section id="projetos" title="Projetos">
      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {profile.projects.map((project) => (
          <li key={project.name}>
            <article
              className={`${card} flex h-full flex-col transition hover:border-indigo-500 hover:shadow-lg motion-safe:hover:-translate-y-1 dark:hover:border-indigo-400`}
            >
              {project.image && (
                <Image
                  src={project.image}
                  alt={`Tela do projeto ${project.name}`}
                  width={640}
                  height={360}
                  className="mb-4 aspect-video w-full rounded-lg object-cover"
                />
              )}
              <h3 className="text-xl font-semibold">{project.name}</h3>
              <p className="mt-3 flex-1 text-slate-600 dark:text-slate-300">
                {project.description}
              </p>
              <ul
                aria-label={`Tecnologias de ${project.name}`}
                className="mt-4 flex flex-wrap gap-2"
              >
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-medium text-indigo-900 dark:bg-indigo-950 dark:text-indigo-200"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex gap-6 text-sm">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`GitHub do projeto ${project.name} (abre em nova aba)`}
                  className={linkStyle}
                >
                  GitHub
                </a>
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Demo do projeto ${project.name} (abre em nova aba)`}
                  className={linkStyle}
                >
                  Demo
                </a>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </Section>
  );
}
