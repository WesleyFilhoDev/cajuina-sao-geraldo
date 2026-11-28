import type { StaticImageData } from "next/image";
import caju1l from "@/assets/products/caju-1l.webp";
import caju200ml from "@/assets/products/caju-200ml.webp";
import caju2l from "@/assets/products/caju-2l.webp";
import cajuLata from "@/assets/products/caju-lata.webp";
import laranja1l from "@/assets/products/laranja-1l.webp";
import laranja200ml from "@/assets/products/laranja-200ml.webp";
import laranja2l from "@/assets/products/laranja-2l.webp";
import laranjaLata from "@/assets/products/laranja-lata.webp";
import zero1l from "@/assets/products/zero-1l.webp";
import zero200ml from "@/assets/products/zero-200ml.webp";
import zeroLata from "@/assets/products/zero-lata.webp";

export type FlavorId = "caju" | "zero" | "laranja";
export type SizeId = "200" | "lata" | "1l" | "2l";

export type FlavorSize = {
  id: SizeId;
  label: string;
  image: StaticImageData;
  alt: string;
};

export type Flavor = {
  id: FlavorId;
  kicker: string;
  name: string;
  description: string;
  /** Nota de rodapé do card (ex.: asterisco do "zero adição"). */
  note?: string;
  /** Tamanho mostrado primeiro. */
  defaultSize: SizeId;
  sizes: FlavorSize[];
};

export const FLAVORS: Flavor[] = [
  {
    id: "caju",
    kicker: "Tradicional",
    name: "São Geraldo Caju",
    description: "O clássico refrigerante de caju, com 5,00% de fruta.",
    defaultSize: "2l",
    sizes: [
      { id: "200", label: "200 ml", image: caju200ml, alt: "São Geraldo Caju, 200 ml" },
      { id: "lata", label: "Lata 350 ml", image: cajuLata, alt: "São Geraldo Caju, Lata 350 ml" },
      { id: "1l", label: "1 L", image: caju1l, alt: "São Geraldo Caju, 1 L" },
      { id: "2l", label: "2 L", image: caju2l, alt: "São Geraldo Caju, 2 L" },
    ],
  },
  {
    id: "zero",
    kicker: "Zero adição de açúcar*",
    name: "São Geraldo Caju Zero",
    description:
      "Refrigerante de caju de baixa caloria, com zero adição de açúcar e 5,00% de fruta.",
    note: "*Contém açúcares próprios dos ingredientes.",
    defaultSize: "1l",
    sizes: [
      { id: "200", label: "200 ml", image: zero200ml, alt: "São Geraldo Caju Zero, 200 ml" },
      { id: "lata", label: "Lata 350 ml", image: zeroLata, alt: "São Geraldo Caju Zero, Lata 350 ml" },
      { id: "1l", label: "1 L", image: zero1l, alt: "São Geraldo Caju Zero, 1 L" },
    ],
  },
  {
    id: "laranja",
    kicker: "33% menos açúcares",
    name: "São Geraldo Laranja",
    description:
      "Refrigerante sabor laranja com 2,50% de fruta e 33% menos açúcares que a versão regular.",
    defaultSize: "2l",
    sizes: [
      { id: "200", label: "200 ml", image: laranja200ml, alt: "São Geraldo Laranja, 200 ml" },
      { id: "lata", label: "Lata 350 ml", image: laranjaLata, alt: "São Geraldo Laranja, Lata 350 ml" },
      { id: "1l", label: "1 L", image: laranja1l, alt: "São Geraldo Laranja, 1 L" },
      { id: "2l", label: "2 L", image: laranja2l, alt: "São Geraldo Laranja, 2 L" },
    ],
  },
];
