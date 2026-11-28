"use client";

import { useReveal } from "@/hooks/useReveal";
import styles from "./Marquee.module.css";

const PHRASES = [
  "O sabor do Nordeste",
  "Refrigerante de caju",
  "Feito em Juazeiro do Norte",
  "Cariri cearense",
];

function MarqueeGroup({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className={styles.group} aria-hidden={hidden || undefined}>
      {[...PHRASES, ...PHRASES].map((phrase, index) => (
        <span key={index} className={styles.item}>
          <span>{phrase}</span>
          <span className={styles.dot} />
        </span>
      ))}
    </div>
  );
}

/** Faixa verde com frases correndo sem parar. */
export function Marquee() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <div ref={ref} className={styles.strip}>
      <div className="sg-rv">
        <div className={styles.track}>
          <MarqueeGroup />
          <MarqueeGroup hidden />
        </div>
      </div>
    </div>
  );
}
