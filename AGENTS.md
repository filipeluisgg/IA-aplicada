# AGENTS.md

## Projeto

Aplicação Next.js (App Router) com React, em JavaScript.

## Comandos

```bash
npm install     # instala dependências
npm run dev     # servidor de desenvolvimento
npm run build   # build de produção
npm run start   # serve o build de produção
npm run db:up   # sobe o Postgres local (Docker)
npm run db:down # desliga o Postgres local
npm test        # build + Postgres + servidor + testes E2E
```

## Next.js

A versão instalada pode diferir do que você conhece. Antes de usar APIs do Next.js, consulte a documentação que acompanha o pacote em `node_modules/next/dist/docs/` em vez de confiar na memória.

## Convenções

- Use o App Router (`app/`); não crie `pages/`.
- Componentes são Server Components por padrão; use `'use client'` apenas quando necessário.
- Siga o estilo do código existente.
- Mantenha as mudanças pequenas e focadas; não adicione dependências sem necessidade.
- Toda rota (página ou `route.js`) precisa de um teste E2E em `tests/`, que acessa o servidor e o banco de dados de verdade (sem mocks); `npm test` faz o build, sobe o Postgres e o servidor e roda os testes.
- Não faça commit ou push sem que o usuário peça.
- Comunique-se com o usuário em português do Brasil.
