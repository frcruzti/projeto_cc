# Patinhas Felizes — Landing page de petshop

Site institucional de uma petshop (banho e tosa, veterinário, hotelzinho e loja) com uma única página de apresentação, botões de agendamento via WhatsApp e seções de serviços, diferenciais, depoimentos e contato.

É um projeto **front-end estático de página única**: não há banco de dados, autenticação, API ou formulários. Todo o conteúdo fica em constantes dentro de `app/page.tsx`.

## Tecnologias

| Item | Versão |
| --- | --- |
| [Next.js](https://nextjs.org) (App Router) | 16.4.6 |
| [React](https://react.dev) / React DOM | 19.3.0 |
| [TypeScript](https://www.typescriptlang.org) | 5 |
| [Tailwind CSS](https://tailwindcss.com) (via `@tailwindcss/turbopack`) | 4.3.3 |
| ESLint + `eslint-config-next` | 9 / 16.4.6 |

- Build e dev server com Turbopack.
- Fontes Geist e Geist Mono carregadas com `next/font/google`.
- Estilização exclusiva com classes Tailwind; sem CSS inline nem styled-components.
- Os componentes são Server Components por padrão (não há `"use client"` na página).

## Pré-requisitos

- Node.js 20.9 ou superior (o projeto foi validado com Node.js 26 e npm 11)
- npm

## Como rodar

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000). A página é atualizada automaticamente ao editar os arquivos.

## Scripts

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Sobe o servidor de desenvolvimento em `localhost:3000` |
| `npm run build` | Gera o build de produção |
| `npm run start` | Sobe o servidor a partir do build de produção (rode `npm run build` antes) |
| `npm run lint` | Executa o ESLint |

Antes de enviar mudanças, rode `npm run build` e `npm run lint` para garantir que o projeto compila sem erros.

## Estrutura

```
projeto-1/
├── app/
│   ├── layout.tsx      # Layout raiz: idioma pt-BR, fontes, metadata e <html>/<body>
│   ├── page.tsx        # Landing page (rota /) com todo o conteúdo e seções
│   ├── globals.css     # Estilos globais e configuração do Tailwind 4
│   └── favicon.ico
├── public/             # Arquivos estáticos (SVGs servidos na raiz, ex.: /next.svg)
├── .claude/            # Convenções do Claude Code (rules) e skills instaladas
├── .agents/            # Skills de agentes de IA instaladas
├── next.config.ts      # Configuração do Next.js e regra de CSS para o Tailwind no Turbopack
├── eslint.config.mjs   # Configuração do ESLint
├── tsconfig.json       # TypeScript; alias de importação `@/*`
├── skills-lock.json    # Versões travadas das skills instaladas
├── AGENTS.md           # Instruções para agentes de IA (Next.js 16)
└── CLAUDE.md           # Convenções do projeto para o Claude Code
```

O projeto usa o App Router sem a pasta `src/`. Novas rotas ficam em `app/`, e o alias `@/*` aponta para a raiz do projeto.

### Estrutura da página

`app/page.tsx` define as listas de conteúdo como constantes no topo do arquivo:

| Constante | Conteúdo |
| --- | --- |
| `MARCA` | Nome da petshop, usado no cabeçalho e no rodapé |
| `WHATSAPP_URL` | Link `wa.me` usado por todos os botões de agendamento |
| `servicos` | Cards da seção "Nossos serviços" |
| `diferenciais` | Cards da seção "Por que nos escolher" |
| `depoimentos` | Depoimentos da seção "O que dizem os tutores" |

A seção de contato (endereço, horário e telefone) está escrita diretamente no JSX da seção `#contato`.

## Pendências de conteúdo

Os dados atuais são de exemplo e precisam ser substituídos antes de publicar:

- `WHATSAPP_URL` aponta para o número `5511999999999`.
- O endereço (`Rua das Flores, 123 · Jardim Primavera`), o horário e o telefone `(11) 99999-9999` na seção de contato são fictícios.
- Os depoimentos e os nomes dos tutores são ilustrativos.

## Observações

- Next.js 16 pode ter APIs diferentes das versões anteriores. Antes de escrever código, consulte a documentação incluída em `node_modules/next/dist/docs/`, conforme indicado em `AGENTS.md`.
- A `next.config.ts` está com `cacheComponents` e `partialPrefetching` ativados, e o Tailwind é processado pelo loader `@tailwindcss/turbopack`.
- Os design tokens do Tailwind 4 são definidos em CSS (`app/globals.css`), não em `tailwind.config.ts`.
- Não existe `tailwind.config.ts` nem as pastas `components/`, `lib/` e `types/` ainda; crie-as quando a primeira necessidade aparecer, seguindo as convenções de `CLAUDE.md`.

## Deploy

A forma mais simples de publicar é pela [Vercel](https://vercel.com/new). Consulte a [documentação de deploy do Next.js](https://nextjs.org/docs/app/building-your-application/deploying) para outras opções.
