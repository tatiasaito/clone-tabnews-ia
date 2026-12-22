# AGENTS.md

## Sobre o projeto

Clone do [TabNews](https://tabnews.com.br) desenvolvido no contexto do [curso.dev](https://curso.dev), com a implementação feita por agentes de IA.

O TabNews é uma comunidade brasileira de conteúdo sobre tecnologia e programação.

## Stack

- Next.js com App Router (JavaScript, sem TypeScript)
- React
- Versões fixadas (sem `^`) no `package.json`

## Comandos

- `npm run dev`: servidor de desenvolvimento na porta 3000
- `npm run build`: build de produção
- `npm start`: serve o build de produção
- `npm run services:up`: sobe o Postgres local no Docker (credenciais em `.env.development`)
- `npm run services:stop` / `npm run services:down`: para / remove o Postgres local
- `npm test`: sobe o Postgres, faz o build, sobe o servidor, roda os testes com Vitest e desliga o servidor

## Convenções

- Manter o código mínimo e seguir as convenções modernas do Next.js.
- Textos da interface e mensagens de commit em português.
- Toda rota precisa de um teste E2E em `tests/` que acessa o servidor e o banco de dados de verdade, sem mocks.
