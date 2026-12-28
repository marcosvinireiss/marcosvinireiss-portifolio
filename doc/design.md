# Design

## Identidade

Minimalismo sofisticado com toque tecnológico: composição editorial, espaços negativos, linhas, grids e metadados. O site comunica valor antes de demonstrar tecnologia.

Evitar: cara de template ou de site gerado por IA, página imitando terminal ou dashboard, todas as seções no mesmo grid de cards e clichês sem mensagem concreta.

Tom: profissional e humano, direto, consultivo, sem jargão.

## Cores

Valores e temas em `src/styles/global.css`. Neutros estruturam, azul identifica e interage, laranja enfatiza pontualmente.

- Usar tokens semânticos; sem hex nem `text-white` em componentes.
- Texto azul: `text-primary-text`, nunca `text-primary`.
- Texto laranja: `text-accent-text`, nunca `text-accent`.
- Sobre `bg-primary`: `text-on-primary`. Sobre `bg-accent`: `text-on-accent`.

O tema segue o sistema até o visitante escolher; os dois temas têm a mesma qualidade.

## Tipografia

| Fonte | Uso |
|---|---|
| Space Grotesk | Títulos |
| Inter | Texto e interface |
| IBM Plex Mono | Metadados e rótulos |

## Movimento

Moderado e com propósito. CSS antes de JavaScript, sem biblioteca externa de animação. Cada seção mantém as próprias animações. Respeitar `prefers-reduced-motion` e nunca esconder conteúdo essencial à espera de script. Exceção: no hero, selo, descrição e botões entram junto com a digitação da segunda frase, com liberação automática se o script falhar.

## Acessibilidade

Mobile first, HTML semântico, hierarquia de títulos, texto alternativo, navegação por teclado, foco visível e contraste nos dois temas. `SkipLink` leva a `#main-content`, que é o `<main>` do `BaseLayout`.
