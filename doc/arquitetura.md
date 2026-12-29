# Arquitetura

## Pastas

| Caminho | Conteúdo |
|---|---|
| `src/pages/` | Rotas |
| `src/layouts/BaseLayout.astro` | Layout único: metadados, tema, header, footer, scroll suave |
| `src/components/ui/`, `layout/` | Componentes genéricos, header e footer |
| `src/components/sections/` | Uma pasta por seção da Home, com textos, estilos e scripts |
| `src/components/projects/` | `list/` e `detail/` de projetos |
| `src/content/` | Coleções `projects` e `testimonials` |
| `src/data/` | Configurações globais do site |
| `src/i18n/utils.ts` | Idiomas suportados e detecção pela URL |
| `src/lib/` | Busca de projetos e depoimentos, datas (`date.ts`) e scroll suave (`lenis.ts`, desligado com movimento reduzido) |
| `src/styles/global.css` | Tokens de tema e estilos globais |
| `src/styles/mock-theme.css` | Cores dos mocks, usadas pelo hero (`.mock-theme`) e por serviços (`.svc-stage`) |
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

A ordem das seções está em `src/pages/index.astro` e `src/pages/en/index.astro`. Os projetos exibidos são a lista fixa `targetIds` em `components/sections/projects/Projects.astro`.

No hero, `HeroMock.astro` aparece a partir de `lg` e `HeroFlow.astro` abaixo disso; os textos dos dois ficam em `hero/i18n.ts`.

O botão do WhatsApp vira uma barra no rodapé no celular e some enquanto um `[data-primary-cta]` ou o footer estão na tela.

Em serviços, os mocks com a lente aparecem só a partir de `lg`; abaixo disso, `ServiceFlow.astro` mostra o antes e depois (textos `before` e `gains` em `services/i18n.ts`). Os textos dos mocks são traduzidos nas próprias peças, com `tr(pt, en)`.

## SEO e ícones

- `BaseLayout` gera título, descrição, canonical, Open Graph, Twitter Cards, `hreflang` e JSON-LD.
- Imagem de compartilhamento padrão: `branding.defaultOgImage`.
- Ícone da aba: `branding.favicon`.
- Ícone de tela inicial: `public/icons/` e `public/site.webmanifest`, gerados a partir do favicon. Regerar quando o logo mudar.
- Sitemap pela integração `@astrojs/sitemap`; `robots.txt` em `src/pages/robots.txt.ts`.
- Analytics: Vercel Analytics; identificadores opcionais em `analytics`, nas configurações.

Em credibilidade, a resposta aparece conforme a rolagem (`--reveal`) e a pergunta é riscada perto do fim da leitura. Celular e tablet usam `answerShort`.
