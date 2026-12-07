// Fontes dos dados (consultadas em dez/2026):
// - Perfil no Google ("Sandra Fagundes Nutriclin"): categoria (nutricionista), endereço, telefone,
//   horário (8h às 18h), entrada acessível para cadeira de rodas e nota 5,0.
// - Instagram @nutrisandrarfagundes e Facebook /sandrafagundesnutri ("Sandra Fagundes - Nutrição Clínica"):
//   só os endereços dos perfis. O Instagram exige login para ler a bio, então os textos abaixo
//   ainda precisam ser conferidos com a profissional (ver "Pendências" no README).
// - Cadastro da empresa (Nutriclin Nutrição Clínica, CNPJ aberto em 2009): "desde 2009".

const googleProfile =
  "https://www.google.com/maps/place/Sandra+Fagundes+Nutriclin/@-29.9423333,-50.9934004,17z/data=!4m6!3m5!1s0x95190b3e4fdadfe9:0x8c0c534e736156d2!8m2!3d-29.9423333!4d-50.9934004!16s%2Fg%2F11c5b3q8b8";

export const site = {
  name: "Sandra Fagundes",
  // O nome aparece em duas linhas no topo da página.
  nameLines: ["Sandra", "Fagundes"],
  shortName: "Nutri Sandra",
  role: "Nutricionista",
  fullRole: "Nutricionista clínica",
  clinic: "Nutriclin",
  city: "Gravataí",
  state: "RS",
  region: "Gravataí · Centro",
  neighborhood: "Centro",
  // TODO: confirmar o número do CRN-2 com a profissional (fica de fora da página enquanto vazio).
  crn: "",
  // Telefone do perfil no Google. TODO: confirmar se é o WhatsApp de agendamento.
  phoneDisplay: "(51) 98509-7482",
  phoneLink: "5551985097482",
  telLink: "tel:+5551985097482",
  // TODO: confirmar um e-mail de contato com a profissional (fica de fora enquanto vazio).
  email: "",
  instagram: "https://www.instagram.com/nutrisandrarfagundes/",
  instagramHandle: "@nutrisandrarfagundes",
  // TODO: confirmar se a página do Facebook segue ativa (o botão some se ficar vazio).
  facebook: "https://www.facebook.com/sandrafagundesnutri/",
  doctoralia: "",
  // O Google só mostrou o horário do dia da consulta (segunda, 8h às 18h).
  // TODO: confirmar os dias de atendimento com a profissional.
  hours: [
    {
      days: "Horário de atendimento",
      time: "Das 8h às 18h · Agende pelo WhatsApp",
    },
  ],
  googleProfile,
  googleRating: {
    score: "5,0",
  },
  geo: {
    latitude: -29.9423333,
    longitude: -50.9934004,
  },
  streetAddress: "R. Pref. Ary Tubbs, 665, Sala 502",
  postalCode: "94010-180",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=-29.9423333,-50.9934004&z=17&hl=pt-BR&output=embed",
  mapsUrl: googleProfile,
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=-29.9423333,-50.9934004",
  seo: {
    title: "Sandra Fagundes | Nutricionista em Gravataí · Agendamento e links",
    description:
      "Links da nutricionista Sandra Fagundes, da Nutriclin, no Centro de Gravataí/RS: agende sua consulta pelo WhatsApp, veja como chegar ao consultório e acompanhe o Instagram.",
    url: "https://studiotche.github.io/bio-nutricionista-sandra-fagundes/",
    ogImage: "/assets/images/og-sandra-fagundes.webp",
  },
  hero: {
    tagline: "Nutrição clínica com escuta, cuidado e um plano que cabe na sua rotina.",
    location: "Consultório no Centro de Gravataí/RS",
  },
  about: {
    eyebrow: "Muito prazer, sou a Sandra!",
    title: "Cuidar da alimentação é cuidar de você por inteiro",
    titleHighlight: "de você por inteiro",
    paragraphs: [
      "Sou nutricionista clínica e atendo na Nutriclin, o meu consultório no Centro de Gravataí, que recebe pacientes desde 2009.",
      "Cada acompanhamento começa por uma consulta sem pressa, para entender a sua rotina, o seu histórico e os seus exames. A partir daí, monto um plano alimentar possível de seguir no dia a dia, com retornos para ajustar o que for preciso.",
    ],
    monogram: "SF",
  },
  // Texto alternativo da foto do topo.
  alts: {
    hero: "Nutricionista Sandra Fagundes sorrindo",
  },
  assets: {
    // Foto do topo (retrato, 960×1200, em .webp). Enquanto vazio, a página mostra o monograma "SF".
    // Para trocar: salve a foto em public/assets/images/hero-sandra-fagundes.webp e preencha
    // hero: "/assets/images/hero-sandra-fagundes.webp".
    hero: "",
    favicon: "/assets/images/favicon-sandra-fagundes.webp",
    whatsapp: "/assets/images/whatsapp.webp",
  },
} as const;

export const whatsappUrl = `https://wa.me/${site.phoneLink}?text=${encodeURIComponent("Olá, Sandra! Gostaria de mais informações para agendar uma consulta.")}`;

// Botões principais da bio, na ordem em que aparecem. Links com `href` vazio ficam de fora.
export const links: {
  icon: "whatsapp" | "pin" | "instagram" | "google" | "facebook";
  label: string;
  detail: string;
  href: string;
  primary?: boolean;
}[] = [
  {
    icon: "whatsapp",
    label: "Agendar consulta",
    detail: `WhatsApp ${site.phoneDisplay}`,
    href: whatsappUrl,
    primary: true,
  },
  {
    icon: "pin",
    label: "Como chegar",
    detail: `${site.neighborhood} de ${site.city} · Abrir rota`,
    href: site.directionsUrl,
  },
  {
    icon: "instagram",
    label: "Instagram",
    detail: site.instagramHandle,
    href: site.instagram,
  },
  {
    icon: "google",
    label: "Avaliações no Google",
    detail: `Nota ${site.googleRating.score} dos pacientes`,
    href: site.googleProfile,
  },
  {
    icon: "facebook",
    label: "Facebook",
    detail: "Sandra Fagundes · Nutrição Clínica",
    href: site.facebook,
  },
];

// TODO: conferir as áreas de atuação com a profissional (texto base de nutrição clínica).
export const specialties = [
  {
    number: "01",
    icon: "/assets/images/maca.svg",
    title: "Consulta de",
    titleHighlight: "Nutrição Clínica",
    text: "Avaliação completa da sua alimentação, rotina, histórico e exames, para entender o que o seu corpo precisa.",
    cta: "Agendar",
  },
  {
    number: "02",
    icon: "/assets/images/folha.svg",
    title: "Reeducação alimentar",
    titleHighlight: "e emagrecimento",
    text: "Um plano alimentar possível de seguir, sem fórmulas mágicas, que respeita o seu gosto e o seu dia a dia.",
    cta: "Quero começar",
  },
  {
    number: "03",
    icon: "/assets/images/pagina.svg",
    title: "Acompanhamento",
    titleHighlight: "e retornos",
    text: "Retornos para ajustar o plano, tirar dúvidas e acompanhar de perto cada resultado.",
    cta: "Saiba mais",
  },
] as const;

export const locations = [
  {
    city: "Gravataí",
    address: "R. Pref. Ary Tubbs, 665 · Sala 502",
    district: "5º andar · Centro · Gravataí/RS · CEP 94010-180",
    note: "Entrada acessível para pessoas em cadeira de rodas",
    type: "Presencial · Hora marcada",
  },
] as const;

export const faqs = [
  [
    "Onde fica o consultório?",
    "Na R. Pref. Ary Tubbs, 665, sala 502 (5º andar), no Centro de Gravataí/RS. O prédio tem entrada acessível para pessoas em cadeira de rodas.",
  ],
  [
    "Como faço para agendar?",
    `É só chamar no WhatsApp ${site.phoneDisplay} e escolher o melhor horário para a sua consulta.`,
  ],
  [
    "Quais são os horários de atendimento?",
    "O consultório atende das 8h às 18h, sempre com hora marcada. Chame no WhatsApp para ver os dias e horários disponíveis.",
  ],
  [
    "O que levar na primeira consulta?",
    "Se tiver, leve os seus exames mais recentes e a lista de medicamentos e suplementos que você usa. Isso ajuda a montar um plano mais completo.",
  ],
] as const;
