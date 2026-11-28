export type SocialNetwork = "instagram" | "facebook" | "youtube";

type Link = { label: string; href: string };

/**
 * Dados de contato do rodapé.
 * Os itens entre [COLCHETES] e os links "#contato" ainda são marcadores do design:
 * troque pelos contatos e perfis oficiais antes de publicar.
 */
export const SITE = {
  name: "Cajuína São Geraldo",
  tagline: "O sabor do Nordeste",
  description:
    "O refrigerante de caju mais amado do mundo, feito com caju do Ceará, do Piauí e do Rio Grande do Norte.",
  address: ["Centro Administrativo", "Av. Dep. Leão Sampaio, 1590 — Lagoa Seca", "Juazeiro do Norte/CE"],
  email: { label: "[E-MAIL DE CONTATO]", href: "#contato" } satisfies Link,
  phone: { label: "[TELEFONE / WHATSAPP]", href: "#contato" } satisfies Link,
  social: [
    { network: "instagram", label: "Instagram da São Geraldo", href: "#contato" },
    { network: "facebook", label: "Facebook da São Geraldo", href: "#contato" },
    { network: "youtube", label: "YouTube da São Geraldo", href: "#contato" },
  ] satisfies Array<Link & { network: SocialNetwork }>,
  privacyPolicyHref: "#contato",
  careersHref: "#contato",
};
