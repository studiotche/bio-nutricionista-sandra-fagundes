# Nutricionista Sandra Fagundes — Página de Bio

Página de links (bio do Instagram) estática, pensada para o celular, da **Sandra Fagundes**, nutricionista da Nutriclin, no Centro de Gravataí/RS: botões de agendamento pelo WhatsApp, rota, Instagram, avaliações do Google e Facebook, seguidos de áreas de atuação, Sobre, endereço com mapa e dúvidas frequentes. Tem dados estruturados (Schema.org) e prévia de link própria.

Base: template Astro do Studio Tchê (mesma estrutura de código, tokens e fontes Newsreader + DM Sans do site da Lenara Limberger), adaptado para uma coluna única de até 480px. Em telas largas, a bio aparece como um cartão centralizado.

Visual tirado das referências de link da bio para nutricionistas: fundo areia (`#EDE6DA`), cartões creme (`#FBF8F1`), verde oliva nos títulos e botões (`#56633B`) e no bloco "Sobre" (`#3F4A2B`, token `--block`), com terracota (`#9C5430`) só nos detalhes (etiquetas, setas e ícones do FAQ).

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

## Foto do topo

A página funciona de dois jeitos, conforme o campo `assets.hero` em `src/data/site.ts`:

- **Vazio (como está hoje):** mostra o monograma "SF" numa moldura em arco.
- **Com foto:** a foto ocupa o topo e se desfaz no fundo de areia, com o nome por cima, como nas referências.

Para colocar a foto, salve um retrato em `public/assets/images/hero-sandra-fagundes.webp` (960×1200, proporção 4:5, rosto na metade de cima) e preencha `hero: "/assets/images/hero-sandra-fagundes.webp"`. Vale ajustar também o texto alternativo em `alts.hero`.

| Imagem | Arquivo | Tamanho |
| --- | --- | --- |
| Foto do topo (pendente) | `hero-sandra-fagundes.webp` | 960×1200 |
| Prévia de link (Open Graph) | `og-sandra-fagundes.webp` | 1200×630 |
| Favicon | `favicon-sandra-fagundes.webp` | 192×192 |

## Pendências antes da publicação definitiva

- **Foto da Sandra** para o topo (o perfil do Google não tem fotos dela e o Instagram não pôde ser lido). Com a foto, vale refazer a prévia de link (`og-sandra-fagundes.webp`).
- **CRN-2:** campo `crn` vazio; quando preenchido, aparece no topo e no rodapé.
- **WhatsApp:** o número (51) 98509-7482 é o telefone do perfil no Google. Confirmar se é o WhatsApp de agendamento.
- **Dias de atendimento:** o Google só mostrou o horário de segunda (8h às 18h). A página diz "das 8h às 18h, com hora marcada", sem citar os dias.
- **Textos:** tagline, Sobre e áreas de atuação foram escritos como texto base de nutrição clínica. Conferir com a profissional (especialidades, se atende online, convênios).
- **"Desde 2009":** vem do cadastro da empresa. Confirmar.
- **Facebook:** confirmar se a página segue ativa (ou esvaziar o campo `facebook` para tirar o botão).
- **Identidade visual:** a paleta veio das referências. Se a Sandra tiver cores próprias no Instagram, trocar os tokens no topo do `global.css`.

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
