import Image from "next/image";
import cajuAmarelo from "@/assets/brand/intro-caju-amarelo.webp";
import cajuVermelho from "@/assets/brand/intro-caju-vermelho.webp";
import faixa from "@/assets/brand/intro-faixa.webp";
import marca from "@/assets/brand/intro-marca.webp";
import styles from "./IntroLoader.module.css";

const MARK_SIZES = "(max-width: 714px) 84vw, 600px";

/** Abertura: a faixa se desenrola, os cajus caem e a marca se monta. */
export function IntroLoader() {
  return (
    <div className={styles.loader} role="status" aria-live="polite" data-sg-loader="">
      <span className="sg-sr">Carregando o site da São Geraldo</span>
      <div className={styles.stage} aria-hidden="true">
        <div className={styles.rays} />
        <div className={styles.center}>
          <div className={styles.mark}>
            <Image
              className={`${styles.layer} ${styles.yellow}`}
              src={cajuAmarelo}
              alt=""
              sizes={MARK_SIZES}
              loading="eager"
              fetchPriority="high"
            />
            <Image
              className={`${styles.layer} ${styles.red}`}
              src={cajuVermelho}
              alt=""
              sizes={MARK_SIZES}
              loading="eager"
              fetchPriority="high"
            />
            <Image
              className={`${styles.layer} ${styles.ribbon}`}
              src={faixa}
              alt=""
              sizes={MARK_SIZES}
              loading="eager"
              fetchPriority="high"
            />
            <Image
              className={`${styles.layer} ${styles.full}`}
              src={marca}
              alt=""
              sizes={MARK_SIZES}
              loading="eager"
            />
            <span className={`${styles.burst} ${styles.burstYellow}`} />
            <span className={`${styles.burst} ${styles.burstYellow} ${styles.echo}`} />
            <span className={`${styles.burst} ${styles.burstRed}`} />
            <span className={`${styles.burst} ${styles.burstRed} ${styles.echo}`} />
          </div>
          <p className={styles.tag}>O sabor do Nordeste</p>
          <div className={styles.bar}>
            <div className={styles.barFill} />
          </div>
        </div>
      </div>
    </div>
  );
}
