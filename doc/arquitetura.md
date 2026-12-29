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
| `src/styles/mock-theme.css` | Cores claras do site desenhado na peça de sites (`.hm-light`) |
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

No hero, o `HeroMock.astro` desenha um site e um painel genéricos sempre no tema claro (`.theme-light`, em `global.css`; estilos em `hero/styles/product-mock.css`); os textos ficam em `hero/i18n.ts`. A versão de telefone do site fica à frente, à direita, alinhada por baixo com a janela de trás: o painel a partir de `lg`, em sincronia com a digitação do título, e o site no computador abaixo disso.

O botão do WhatsApp vira uma barra no rodapé no celular e some enquanto um `[data-primary-cta]` ou o footer estão na tela.

Em serviços, as três peças são comparações com divisória (`Compare.astro`, sempre no tema claro), em todos os tamanhos de tela: `SystemsCompare.astro`, `SitesCompare.astro` (que reaproveita `Piece2Outside.astro` no lado novo; abaixo de `lg`, só o telefone) e `ApisCompare.astro`. Os textos das peças são traduzidos no próprio componente.

## SEO e ícones

- `BaseLayout` gera título, descrição, canonical, Open Graph, Twitter Cards, `hreflang` e JSON-LD.
- Imagem de compartilhamento padrão: `branding.defaultOgImage`.
- Ícone da aba: `branding.favicon`.
- Ícone de tela inicial: `public/icons/` e `public/site.webmanifest`, gerados a partir do favicon. Regerar quando o logo mudar.
- Sitemap pela integração `@astrojs/sitemap`; `robots.txt` em `src/pages/robots.txt.ts`.
- Analytics: Vercel Analytics sempre; GTM (`gtmId`), Clarity (`clarityId`) e Meta Pixel (`metaPixelId`) em `analytics`, nas configurações.
  - `components/analytics/Tracking.astro` mostra o aviso de cookies e só carrega essas ferramentas depois do aceite, e só no domínio de `site` (localhost e prévias não enviam nada). O GA4 é configurado dentro do GTM.
  - Eventos enviados ao `dataLayer`: `whatsapp_click`, `email_click`, `project_open`, `resume_open`, `language_switch` e `compare_use`, com o parâmetro `place` (`project_open` também leva `project`).
  - Páginas de privacidade em `/privacidade/` e `/en/privacy/`; o rodapé reabre o aviso.

Em credibilidade, a resposta aparece conforme a rolagem (`--reveal`) e a pergunta é riscada perto do fim da leitura. Celular e tablet usam `answerShort`.
