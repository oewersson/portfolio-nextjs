# Portfólio de Ewersson

Site pessoal de uma página, em português, para apresentar quem é Ewersson, desenvolvedor full-stack, o que faz e como entrar em contato.

## O que tem no site

- **Topo:** nome, título, frase de apresentação e botões para GitHub e contato.
- **Sobre mim:** resumo curto.
- **Projetos:** três cards com descrição, tecnologias e links para GitHub e demo.
- **Habilidades:** tecnologias separadas em frontend, backend, DevOps e ferramentas.
- **Contato:** e-mail, GitHub e LinkedIn.

O layout se adapta a celular, tablet e computador. O tema escuro é o padrão, e a escolha entre claro e escuro fica salva no navegador.

## Stack

| Tecnologia | Uso |
|---|---|
| [Next.js 16](https://nextjs.org) (App Router) | Estrutura do site |
| React 19 | Interface |
| TypeScript | Tipagem |
| Tailwind CSS 4 | Estilos |
| ESLint | Verificação do código |

Não há banco de dados: o conteúdo pessoal vem de um único arquivo.

## Como rodar

Requisito: Node.js 20.19 ou mais recente (com npm).

```bash
npm ci        # instala as dependências nas versões travadas
npm run dev   # abre o site em http://localhost:3000
```

Antes de publicar uma alteração:

```bash
npm run lint   # procura problemas no código
npm run build  # gera a versão de produção
```

## Como editar o conteúdo

Edite [`src/data/profile.ts`](src/data/profile.ts).

| Campo | O que muda |
|---|---|
| `name`, `title` | Nome e cargo (topo, rodapé e título da aba) |
| `bio` | Frase do topo e descrição do site para buscadores |
| `about` | Parágrafos de "Sobre mim" |
| `contacts` | Usuário do GitHub, e-mail e endereço do LinkedIn |
| `projects` | Cards de projetos |
| `skills` | Tecnologias por categoria |

### Antes de divulgar

> **Atenção:** o e-mail (`seu@email.com`), o LinkedIn (`seu-perfil`) e os três projetos são **exemplos**. Os links de demo apontam para `example.com`.

- [ ] Trocar `contacts.email` e `contacts.linkedin`.
- [ ] Trocar os três itens de `projects` (nome, descrição, tags, `githubUrl` e `demoUrl`).
- [ ] Revisar `bio`, `about` e `skills` e manter só o que for verdade para você.

### Usuário do GitHub: 4 lugares

O usuário `ewersson-tech` aparece repetido em **4 lugares** do arquivo. Para trocar, altere todos:

1. `contacts.github` (só o nome de usuário)
2. `githubUrl` do primeiro projeto
3. `githubUrl` do segundo projeto
4. `githubUrl` do terceiro projeto

### Imagem de um projeto (opcional)

Coloque o arquivo em `public/projetos/` (crie a pasta) e informe o caminho no projeto:

```ts
image: "/projetos/minha-imagem.png",
```

## Como publicar na Vercel

1. Confirme que o código do site já está no branch `master` (merge feito) e que o conteúdo de exemplo foi trocado.
2. Entre em [vercel.com](https://vercel.com) com a sua conta do GitHub.
3. Clique em **Add New** → **Project** e importe o repositório `portfolio-nextjs`.
4. Mantenha o que a Vercel detectar (Next.js). Não há variáveis de ambiente para preencher.
5. Clique em **Deploy** e copie o endereço gerado.

Depois disso, cada novo commit em `master` gera uma nova publicação automaticamente.

## Estrutura

```text
src/
├── app/          # página, layout e estilos globais
├── components/   # seções do site
└── data/         # profile.ts (conteúdo) e links.ts (montagem de links)
docs/SPEC.md      # especificação do MVP
marketing/        # material de divulgação
```
