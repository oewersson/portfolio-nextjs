import { githubUrl } from "@/data/links";
import { profile } from "@/data/profile";
import { primaryButton, secondaryButton } from "./styles";

export function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="inicio-titulo"
      className="mx-auto w-full max-w-5xl px-5 py-20 sm:px-8 sm:py-28 lg:py-36"
    >
      <p className="text-base font-semibold text-indigo-700 sm:text-lg dark:text-indigo-300">
        {profile.title}
      </p>
      <h1
        id="inicio-titulo"
        className="mt-3 text-4xl font-bold tracking-tight break-words sm:text-6xl lg:text-7xl"
      >
        Olá, eu sou {profile.name}
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
        {profile.bio}
      </p>
      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Ver GitHub (abre em nova aba)"
          className={primaryButton}
        >
          Ver GitHub
        </a>
        <a href="#contato" className={secondaryButton}>
          Entrar em contato
        </a>
      </div>
    </section>
  );
}
