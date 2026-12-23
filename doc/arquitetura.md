# Arquitetura

## Pastas

| Caminho | Conteúdo |
|---|---|
| `src/pages/` | Rotas |
| `src/layouts/BaseLayout.astro` | Layout único: metadados, tema, header, footer, scroll suave |
| `src/components/ui/`, `layout/` | Componentes genéricos, header e footer |
| `src/features/home/components/` | Uma pasta por seção da Home |
| `src/features/projects/` | Listagem e detalhe de projetos |
| `src/content/` | Coleções `projects` e `testimonials` |
| `src/data/` | Configurações globais do site |
| `src/i18n/utils.ts` | Idiomas suportados e detecção pela URL |
| `src/lib/lenis.ts` | Scroll suave, desligado com movimento reduzido |
| `src/utils/date.ts` | Validação, formatação e comparação de datas |
| `src/styles/global.css` | Tokens de tema e estilos globais |
| `public/` | Painéis do CMS, uploads, ícones e `site.webmanifest` |

Imports usam o alias `@/` (`src/`).

## Rotas e idiomas

| Página | pt-br (padrão) | en |
|---|---|---|
| Home | `/` | `/en/` |
| Projetos | `/projetos/` | `/en/projects/` |
| Detalhe | `/projetos/[...id]` | `/en/projects/[...id]` |

`404.astro` existe só em português. `project.id` é o nome do arquivo Markdown.

Os textos de interface ficam no `i18n.ts` da seção ou no próprio componente. Cada página passa `alternateUrl` ao `BaseLayout`, que gera o seletor de idioma e o `hreflang`.

## Home

A ordem das seções está em `src/pages/index.astro` e `src/pages/en/index.astro`. Os projetos exibidos são a lista fixa `targetIds` em `features/home/components/projects/Projects.astro`.

## SEO e ícones

- `BaseLayout` gera título, descrição, canonical, Open Graph, Twitter Cards, `hreflang` e JSON-LD.
- Imagem de compartilhamento padrão: `branding.defaultOgImage`.
- Ícone da aba: `branding.favicon`.
- Ícone de tela inicial: `public/icons/` e `public/site.webmanifest`, gerados a partir do favicon. Regerar quando o logo mudar.
- Sitemap pela integração `@astrojs/sitemap`; `robots.txt` em `src/pages/robots.txt.ts`.
- Analytics: Vercel Analytics; identificadores opcionais em `analytics`, nas configurações.
