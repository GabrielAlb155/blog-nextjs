# Blog Next.js

Blog desenvolvido com o App Router do Next.js, com uma página para cada artigo e metadados de SEO próprios. Exercício do curso Full Stack Java da EBAC.

## Links

- Aplicação: (cole aqui o link da Vercel)
- Repositório: https://github.com/GabrielAlb155/blog-nextjs

## Tecnologias

- Next.js (App Router)
- React
- TypeScript
- CSS
- slugify

## Funcionalidades

- Lista de artigos na página inicial
- Rotas dinâmicas em `/artigos/[slug]`
- Dados carregados de um JSON local em Server Components, sem `useEffect`
- `title` e `description` únicos por artigo com `generateMetadata`
- Modo claro/escuro
- Layout responsivo para celular, tablet e PC

## Renderização

As páginas são estáticas (SSG): os artigos usam `generateStaticParams` e a home usa `force-static`. Essa escolha faz sentido porque o conteúdo do blog muda pouco.

## Como rodar

```bash
git clone https://github.com/GabrielAlb155/blog-nextjs.git
cd blog-nextjs
npm install
npm run dev
```

Depois, abra http://localhost:3000.
