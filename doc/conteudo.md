# Conteúdo e CMS

`src/content.config.ts` é a referência de campos e validações.

## CMS

Existem dois CMS, o de produção e o local, cada um com o próprio `config.yml`. Os campos são os mesmos nos dois; só o backend muda.

| Painel | Configuração | Grava em |
|---|---|---|
| `/admin/` (produção) | `public/admin/config.yml` (`turbo-github`, branch `main`) | GitHub |
| `/admin-local/` | `public/admin-local/config.yml` (backend local) | disco, via `npm run dev` |

Os dois painéis editam projetos, depoimentos e configurações. Mídia vai para `public/uploads/`.

Ao mudar um campo, atualizar o schema, os dois YAML, os arquivos existentes e os componentes que o leem.

## Projetos

Um Markdown por projeto em `src/content/projects/`. O corpo do arquivo não aparece: o texto vem do frontmatter.

| Campo | Regra |
|---|---|
| `title`, `presentation.title` | Nome em português e em inglês |
| `apresentacao`, `presentation` | Subtítulo obrigatório e descrição, por idioma |
| `caseStudy.pt`, `caseStudy.en` | `detailed` publicado exige contexto, desafio ou solução em português |
| `highlight.pt`, `highlight.en` | `outcome` obrigatório se `featured`; até 3 métricas |
| `kind` | `detailed` tem página própria; `external` exige `links.liveUrl` e não aceita `repoUrl` |
| `status` | `live`, `migrating`, `private`, `offline`; projeto externo só tem link em `live` ou `migrating` |
| `startDate`, `launchDate` | `DD-MM-YYYY`; lançamento não pode ser anterior ao início |
| `featured`, `published` | Destaque e publicação |
| `thumb.desktop`, `thumb.mobile` | Capas em WebP (até 1600px de largura). A Home usa a `desktop` em todos os tamanhos de tela. O CMS não converte: enviar imagens já em WebP |

A listagem ordena por destaque, data (`launchDate` ou `startDate`, mais recente primeiro) e título. A Home usa lista própria (ver [Arquitetura](arquitetura.md#home)).

Renomear o `title` não renomeia o arquivo nem a URL.

## Depoimentos

Um Markdown por registro em `src/content/testimonials/`. Obrigatórios: `name` e `quote`. `language` é `pt-br` ou `en`, o idioma original. Um depoimento em português só aparece em `/en/` com `quoteEn` preenchido, com o aviso de tradução; `roleEn` e `contextEn` são opcionais. Sem `avatar`, aparecem as iniciais. `projectSlug` (nome do arquivo do projeto, sem `.md`) cria o link para a página do projeto. Destacados vêm primeiro, depois ordem alfabética.

Publicar somente depoimentos reais e autorizados.

## Configurações do site

`src/data/site-settings.json`, validado por `src/data/site-settings.ts`: dados pessoais, contato, local, disponibilidade, marca, SEO e analytics. Importar sempre de `site-settings.ts`. O arquivo é público: não guardar segredos. `whatsappMessage` vale só para o português; o inglês usa textos próprios nos componentes.

## Como escrever um projeto

Escrever para quem contrata: o problema do negócio, o que foi construído e o que melhorou.

- Só métricas e resultados confirmados; separar o observado do esperado.
- `features` e `results`: uma entrega por item, ligada à utilidade.
- `role`: o que foi feito pessoalmente e o que foi em equipe.
- `stack`: apenas o que teve peso na entrega.
- `gallery[].alt`: descrever o que a imagem mostra.
- Inglês natural, sem tradução literal.
