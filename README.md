# Nutricionista Sandra Fagundes — Página de Bio

Página de links (bio do Instagram) estática, pensada para o celular, da **Sandra Fagundes**, nutricionista da Nutriclin, no Centro de Gravataí/RS: foto, nome e botões de agendamento pelo WhatsApp, rota, Instagram, avaliações do Google e Facebook, seguidos de áreas de atuação, Sobre, endereço com mapa e dúvidas frequentes. Tem dados estruturados (Schema.org) e prévia de link própria.

Base: template Astro do Studio Tchê (mesma estrutura de código, tokens e fontes Newsreader + DM Sans do site da Lenara Limberger), adaptado para uma coluna única de até 480px. Em telas largas, a bio aparece como um cartão centralizado.

Visual no estilo da referência escolhida pelo estúdio (link da bio "Marina Alves"): foto em bloco com curva embaixo e forma terracota com ramo no canto, nome em serifa escura e botões cheios, um em terracota (`#A85833`), um em verde oliva (`#56623C`) e os demais em areia (`#E7D6BF`), sobre fundo creme (`#F4EDE3`). O bloco "Sobre" usa o oliva (token `--block`) e a chamada final repete as formas orgânicas da referência.

## Stack

- [Astro](https://astro.build/) 6
- TypeScript
- CSS com design tokens (`src/styles/global.css`)
- `@astrojs/sitemap`

## Conteúdo

Todos os dados estão em `src/data/site.ts`: dados da profissional (`site`), botões do topo (`links`), áreas de atuação (`specialties`), endereço (`locations`) e dúvidas (`faqs`). Botões com `href` vazio ficam de fora da página.

Fontes usadas:

- Perfil no Google ("Sandra Fagundes Nutriclin"): categoria, endereço (R. Pref. Ary Tubbs, 665, sala 502, 5º andar), telefone, horário das 8h às 18h, entrada acessível e nota 5,0.
- Instagram [@nutrisandrarfagundes](https://www.instagram.com/nutrisandrarfagundes/) e Facebook [/sandrafagundesnutri](https://www.facebook.com/sandrafagundesnutri/): só os endereços dos perfis (o Instagram exige login para ler a bio e as fotos).
- Cadastro da empresa (Nutriclin Nutrição Clínica): "desde 2009".

## Imagens que mudam por cliente

Ficam em `public/assets/images/`:

| Imagem | Arquivo | Tamanho |
| --- | --- | --- |
| Foto do topo (cabeça e ombros) | `hero-sandra-fagundes.webp` | 960×845 |
| Prévia de link (Open Graph) | `og-sandra-fagundes.webp` | 1200×630 |
| Favicon | `favicon-sandra-fagundes.webp` | 192×192 |

A foto do topo foi enviada pelo estúdio e recortada para mostrar cabeça e ombros (o livro que ela segura na foto original fica de fora). Para trocar, salve outra no mesmo arquivo e tamanho e ajuste o texto alternativo em `alts.hero`. Se o campo `assets.hero` ficar vazio, a página mostra o monograma "SF" no lugar da foto.

A cor de cada botão do topo é o campo `tone` da lista `links` (`terracotta`, `olive` ou `sand`).

## Pendências antes da publicação definitiva

- **CRN-2:** campo `crn` vazio; quando preenchido, aparece no topo e no rodapé.
- **WhatsApp:** o número (51) 98509-7482 é o telefone do perfil no Google. Confirmar se é o WhatsApp de agendamento.
- **Dias de atendimento:** o Google só mostrou o horário de segunda (8h às 18h). A página diz "das 8h às 18h, com hora marcada", sem citar os dias.
- **Textos:** tagline, Sobre e áreas de atuação foram escritos como texto base de nutrição clínica. Conferir com a profissional (especialidades, se atende online, convênios).
- **"Desde 2009":** vem do cadastro da empresa. Confirmar.
- **Facebook:** confirmar se a página segue ativa (ou esvaziar o campo `facebook` para tirar o botão).
- **Identidade visual:** a paleta veio da referência. Se a Sandra tiver cores próprias no Instagram, trocar os tokens no topo do `global.css`.

## Desenvolvimento

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

O deploy no GitHub Pages roda pelo workflow `.github/workflows/astro.yml` a cada push na `main` (em Settings → Pages, a fonte precisa estar em "GitHub Actions").
