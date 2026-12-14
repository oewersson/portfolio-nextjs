import { emailUrl, githubUrl } from "@/data/links";
import { profile } from "@/data/profile";
import { Section } from "./Section";
import { primaryButton, secondaryButton } from "./styles";

export function Contact() {
  return (
    <Section id="contato" title="Contato">
      <p className="max-w-2xl text-lg text-slate-600 dark:text-slate-300">
        Tem um projeto ou uma oportunidade? Vamos conversar.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <a
          href={emailUrl}
          aria-label={`Enviar e-mail para ${profile.contacts.email}`}
          className={primaryButton}
        >
          E-mail
        </a>
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub (abre em nova aba)"
          className={secondaryButton}
        >
          GitHub
        </a>
        <a
          href={profile.contacts.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn (abre em nova aba)"
          className={secondaryButton}
        >
          LinkedIn
        </a>
      </div>
    </Section>
  );
}
