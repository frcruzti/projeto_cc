# Projeto 1

Aplicação web construída com [Next.js 16](https://nextjs.org) (App Router), [React 19](https://react.dev), [TypeScript](https://www.typescriptlang.org) e [Tailwind CSS 4](https://tailwindcss.com).

## Estado atual

O projeto está na estrutura inicial gerada pelo `create-next-app` (template com Tailwind). A página em `app/page.tsx` ainda é o template padrão; é o ponto de partida para as próximas telas.

## Tecnologias

| Item | Versão |
| --- | --- |
| Next.js | 16.4.6 |
| React / React DOM | 19.3.0 |
| TypeScript | 5 |
| Tailwind CSS (`@tailwindcss/turbopack`) | 4.3.3 |
| ESLint + `eslint-config-next` | 9 / 16.4.6 |

O build usa Turbopack, e as fontes Geist e Geist Mono são carregadas com `next/font/google`.

## Pré-requisitos

- Node.js 20.9 ou superior (o projeto foi validado com Node.js 26 e npm 11)
- npm

## Como rodar

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador. A página é atualizada automaticamente ao editar os arquivos.

## Scripts

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Sobe o servidor de desenvolvimento em `localhost:3000` |
| `npm run build` | Gera o build de produção |
| `npm run start` | Sobe o servidor a partir do build de produção (rode `npm run build` antes) |
| `npm run lint` | Executa o ESLint |

## Estrutura

```
projeto-1/
├── app/
│   ├── layout.tsx      # Layout raiz: fontes, metadata e <html>/<body>
│   ├── page.tsx        # Página inicial (rota /)
│   ├── globals.css     # Estilos globais e configuração do Tailwind
│   └── favicon.ico
├── public/             # Arquivos estáticos (SVGs servidos na raiz, ex.: /next.svg)
├── next.config.ts      # Configuração do Next.js e regra de CSS para o Tailwind no Turbopack
├── eslint.config.mjs   # Configuração do ESLint
├── tsconfig.json       # TypeScript; alias de importação `@/*`
├── AGENTS.md           # Instruções para agentes de IA (Next.js 16)
└── CLAUDE.md           # Convenções do projeto para o Claude Code
```

O projeto usa o App Router sem a pasta `src/`. Novas rotas ficam em `app/`, e o alias `@/*` aponta para a raiz do projeto.

## Observações

- Next.js 16 pode ter APIs diferentes das versões anteriores. Antes de escrever código, consulte a documentação incluída em `node_modules/next/dist/docs/`, conforme indicado em `AGENTS.md`.
- A `next.config.ts` está com `cacheComponents` e `partialPrefetching` ativados, e o Tailwind é processado pelo loader `@tailwindcss/turbopack`.
- Os design tokens do Tailwind 4 são definidos em CSS (`app/globals.css`), não em `tailwind.config.ts`.

## Deploy

A forma mais simples de publicar é pela [Vercel](https://vercel.com/new). Consulte a [documentação de deploy do Next.js](https://nextjs.org/docs/app/building-your-application/deploying) para outras opções.
