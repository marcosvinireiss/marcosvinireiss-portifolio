# Portfólio de Marcos Reis

Site estático em Astro, pt-br e en, publicado em https://marcosvinireiss.vercel.app.

Astro 7, TypeScript, Tailwind CSS 4, React 19, Decap CMS e Vercel. Node `>=22.23.4`.

## Comportamento

- Pergunta se responde no chat.
- Fazer só o pedido.
- Commit, push, rebase, stash e branch só a pedido.
- Ler antes de sobrescrever.

## Build

**Nunca rodar o build a não ser que o usuário peça.** Comando: `npm run build`.

## Verificação proporcional

| Mudança | Check |
|---|---|
| Documentação | Conferir caminhos e nomes citados |
| Conteúdo ou schema | `npx astro sync` |
| Componente ou estilo | Abrir a página em `npm run dev` (tema claro e escuro, mobile, pt e en) |
| JSON ou YAML | Conferir a sintaxe e, no CMS, os dois arquivos de configuração |

## Comandos e estrutura

- `npm run dev`: Astro e decap-server. Para rodar o Astro em segundo plano: `npx astro dev --background` (`stop`, `status`, `logs`).
- [Arquitetura](doc/arquitetura.md), [Conteúdo](doc/conteudo.md), [Design](doc/design.md).

Ao mudar o código, atualizar o doc correspondente: curto, só o que existe, sem histórico nem planos.

## Segurança

- Nada de segredos no Git nem em `public/` ou `site-settings.json`.
- Não editar `dist/`, `.astro/`, `.vercel/` nem `node_modules/`.
- Publicar somente depoimentos e métricas reais.
- Operações destrutivas (apagar conteúdo, `git reset`, `git clean`) só a pedido.

## Idioma

Conversa, documentação e comentários em português. Identificadores em inglês, exceto os campos já existentes.
