// Único arquivo com os dados pessoais do portfólio. Edite aqui.

export interface Contacts {
  /** Nome de usuário no GitHub (sem a URL). */
  github: string;
  email: string;
  /** URL completa do perfil. */
  linkedin: string;
}

export interface Project {
  name: string;
  description: string;
  tags: string[];
  githubUrl: string;
  demoUrl: string;
  /** Opcional: caminho de uma imagem dentro de `public/`, ex.: "/projetos/loja.png". */
  image?: string;
}

export interface Skills {
  frontend: string[];
  backend: string[];
  devops: string[];
  tools: string[];
}

export interface Profile {
  name: string;
  title: string;
  /** Frase curta exibida no topo da página. */
  bio: string;
  /** Parágrafos da seção "Sobre mim". */
  about: string[];
  contacts: Contacts;
  projects: Project[];
  skills: Skills;
}

export const profile: Profile = {
  name: "Ewersson",
  title: "Desenvolvedor Full-Stack",
  bio: "Construo aplicações web rápidas, acessíveis e bem cuidadas, do banco de dados à interface.",
  about: [
    "Sou desenvolvedor full-stack e gosto de transformar problemas reais em produtos simples de usar.",
    "Trabalho com TypeScript, React e Node.js, sempre buscando código limpo, bem testado e fácil de manter.",
  ],
  contacts: {
    github: "ewersson-tech",
    email: "seu@email.com",
    linkedin: "https://www.linkedin.com/in/seu-perfil",
  },
  // Projetos de exemplo: troque pelos seus, com os links reais.
  projects: [
    {
      name: "Loja Virtual",
      description:
        "Exemplo de e-commerce com catálogo, carrinho de compras e finalização de pedido.",
      tags: ["Next.js", "TypeScript", "Tailwind CSS"],
      githubUrl: "https://github.com/ewersson-tech",
      demoUrl: "https://example.com",
    },
    {
      name: "Gestor de Tarefas",
      description:
        "Exemplo de aplicativo para organizar tarefas em quadros, com login e filtros.",
      tags: ["React", "Node.js", "PostgreSQL"],
      githubUrl: "https://github.com/ewersson-tech",
      demoUrl: "https://example.com",
    },
    {
      name: "API de Pagamentos",
      description:
        "Exemplo de API REST com autenticação, documentação e testes automatizados.",
      tags: ["NestJS", "Docker", "Jest"],
      githubUrl: "https://github.com/ewersson-tech",
      demoUrl: "https://example.com",
    },
  ],
  skills: {
    frontend: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    backend: ["Node.js", "NestJS", "PostgreSQL", "APIs REST"],
    devops: ["Docker", "GitHub Actions", "Vercel", "Linux"],
    tools: ["Git", "VS Code", "Figma", "Postman"],
  },
};
