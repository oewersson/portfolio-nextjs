# Portfolio Next.js — SPEC (MVP)

## 1. Visão Geral
Portfólio pessoal do Ewersson (Desenvolvedor Full-Stack) em Next.js 14+ (App Router), TypeScript, Tailwind CSS. Sem banco de dados — dados centralizados em `src/data/profile.ts`.

## 2. Stack
- **Framework**: Next.js 14+ (App Router)
- **Linguagem**: TypeScript (strict)
- **Estilo**: Tailwind CSS
- **Lint/Format**: ESLint + Prettier (config padrão Next.js)
- **Deploy**: Vercel (configuração zero)
- **Node**: >= 20

## 3. Arquitetura de Dados
Arquivo único de verdade: `src/data/profile.ts`
```ts
export const profile = {
  name: "Ewersson",
  title: "Desenvolvedor Full-Stack",
  bio: "Breve bio...",
  contacts: {
    github: "ewersson-tech",
    email: "seu@email.com",
    linkedin: "https://linkedin.com/in/seu-perfil",
  },
  projects: [
    { name, description, tags: string[], githubUrl, demoUrl, image? }
  ],
  skills: {
    frontend: [],
    backend: [],
    devops: [],
    tools: [],
  },
};
```
Todas as páginas/components consomem **apenas** este arquivo.

## 4. Seções da Página (`app/page.tsx`)
| Seção | Conteúdo | Fonte |
|-------|----------|-------|
| Hero | Nome, título, bio, botões GitHub/Contato | `profile` |
| Sobre | Resumo editável | `profile.bio` |
| Projetos | 3 cards (nome, tags, links GitHub/Demo) | `profile.projects` |
| Habilidades | Badges por categoria | `profile.skills` |
| Contato + Footer | Links GitHub, email, LinkedIn | `profile.contacts` |

## 5. Requisitos Não-Funcionais
- **Dark mode** nativo (Tailwind `dark:` + `media` ou `class`)
- **Responsivo**: mobile-first, breakpoints `sm` `md` `lg` `xl`
- **Acessibilidade**: semantic HTML, `alt` em imagens, contraste AA
- **Performance**: `next/image` para imagens, `font-optimization`, `metadata` SEO
- **Build limpo**: `npm run lint` e `npm run build` sem erros/warnings

## 6. Critérios de Aceite (Definition of Done)
1. Repo criado no GitHub (`oewersson/portfolio-nextjs`)
2. Branch `feat/portfolio-mvp` com implementação completa
3. `npm run lint` → 0 erros
4. `npm run build` → sucesso (exit code 0)
5. Todos os dados vindos de `src/data/profile.ts` (zero hardcode nas páginas)
6. Layout responsivo testado em 375px, 768px, 1440px
7. Dark mode funcional (toggle ou `prefers-color-scheme`)
8. PR aberto no GitHub com title `feat: portfolio MVP` e descrição apontando para este SPEC

## 7. Tarefas para @Dev
- [ ] Criar branch `feat/portfolio-mvp`
- [ ] `npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm`
- [ ] Criar `src/data/profile.ts` com dados de exemplo (3 projetos, skills, contatos)
- [ ] Implementar `app/page.tsx` consumindo `profile.ts`
- [ ] Componentes: `Hero`, `About`, `Projects`, `Skills`, `Contact`, `Footer`
- [ ] Configurar `next.config.ts` (images, metadata)
- [ ] Adicionar `darkMode: 'class'` no `tailwind.config.ts` + toggle no header
- [ ] Rodar `npm run lint` e `npm run build` até passar
- [ ] Push + `gh pr create --title "feat: portfolio MVP" --body "Implementa SPEC em docs/SPEC.md"`

---

**Próximo**: @Dev assume a implementação na branch `feat/portfolio-mvp`.