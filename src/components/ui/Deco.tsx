import Image, { type StaticImageData } from "next/image";
import styles from "./Deco.module.css";

/** `caju`: peça colorida com sombra. `ink`/`cream`: carimbo translúcido escuro/claro. */
export type DecoTone = "caju" | "ink" | "cream";
/** Três flutuações lentas diferentes, ou giro contínuo (sóis). */
export type DecoMotion = "floatA" | "floatB" | "floatC" | "spin";

export type DecoItem = {
  src: StaticImageData;
  tone: DecoTone;
  motion: DecoMotion;
  /** Largura em px. */
  width: number;
  left?: string;
  right?: string;
  top?: string;
  bottom?: string;
  /** Atraso da animação em segundos (negativo começa no meio do ciclo). */
  delay?: number;
};

/** Camada decorativa atrás do conteúdo de uma seção `.sg-has-deco`. */
export function Deco({ items }: { items: DecoItem[] }) {
  return (
    <div className="sg-deco" aria-hidden="true">
      {items.map((item, index) => (
        <Image
          key={index}
          src={item.src}
          alt=""
          className={`${styles.piece} ${styles[item.tone]} ${styles[item.motion]}`}
          style={{
            left: item.left,
            right: item.right,
            top: item.top,
            bottom: item.bottom,
            width: item.width,
            animationDelay: item.delay ? `${item.delay}s` : undefined,
          }}
        />
      ))}
    </div>
  );
}
