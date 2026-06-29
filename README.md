# AutoLux — Catálogo de Supercars

Projeto desenvolvido para a **AV3 de Desenvolvimento Web** com Next.js, TypeScript e Tailwind CSS.

## Sobre o Projeto

O **AutoLux** é uma plataforma de catálogo digital de supercars e automóveis de luxo. O sistema apresenta os modelos mais exclusivos do mundo com informações técnicas e preços baseados em análise de mercado brasileiro (Jun/2026).

## Páginas

| Rota | Descrição |
|---|---|
| `/` | Home com hero, estatísticas e destaques |
| `/catalogo` | 12 modelos de 6 marcas com specs e preços |
| `/marcas` | Perfil de cada fabricante (Ferrari, Bugatti, Rolls-Royce, McLaren, Porsche, Lamborghini) |
| `/servicos` | Serviços automotivos especializados |

## Tecnologias

- [Next.js 16](https://nextjs.org/) — Framework React com App Router
- [TypeScript](https://www.typescriptlang.org/) — Tipagem estática
- [Tailwind CSS](https://tailwindcss.com/) — Estilização utilitária
- Tema escuro (preto, cinza e branco)

## Como rodar

```bash
npm install
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000)

## Requisitos da AV3 atendidos

- [x] Projeto React com Next.js (App Router)
- [x] Mínimo de 4 páginas
- [x] Tema coerente com conteúdo real
- [x] Pelo menos 1 imagem por página
- [x] Navegação usando `<Link>` (não `<a>`)
