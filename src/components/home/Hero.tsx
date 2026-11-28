"use client";

import Image from "next/image";
import caju2l from "@/assets/products/caju-2l.webp";
import cajuLata from "@/assets/products/caju-lata.webp";
import zeroLata from "@/assets/products/zero-lata.webp";
import { Deco, type DecoItem } from "@/components/ui/Deco";
import { decoImages as d } from "@/components/ui/decoImages";
import { useHome } from "./HomeShell";
import { revealAttr } from "./reveal";
import styles from "./Hero.module.css";

const HERO_DECO: DecoItem[] = [
  { src: d.cajuAmarelo, tone: "caju", motion: "floatA", left: "41%", top: "4%", width: 54, delay: -1 },
  { src: d.cajuVermelho, tone: "caju", motion: "floatB", left: "1%", bottom: "2%", width: 62, delay: -3 },
  { src: d.passaroTinta, tone: "ink", motion: "floatB", left: "20%", top: "0%", width: 72, delay: -2 },
  { src: d.estrelaTinta, tone: "ink", motion: "floatC", left: "34%", top: "66%", width: 26, delay: -4 },
  { src: d.folhaCajueiro, tone: "caju", motion: "floatC", left: "44%", bottom: "6%", width: 58, delay: -2 },
  { src: d.solTinta, tone: "ink", motion: "spin", right: "-2%", bottom: "-6%", width: 120 },
];

export function Hero() {
  const { heroReveal, pourOn, heroBottleRef } = useHome();

  return (
    <section className={`${styles.hero} sg-has-deco`} data-reveal={revealAttr(heroReveal)}>
      <Deco items={HERO_DECO} />

      <div className={styles.copy}>
        <p className={`${styles.kicker} sg-rv d1`}>Refrigerante de caju · Juazeiro do Norte, CE</p>
        <h1 className={`${styles.title} sg-rv d2`}>
          O sabor do <span className={styles.accent}>Nordeste</span>
        </h1>
        <p className={`${styles.lead} sg-rv d3`}>
          O refrigerante de caju mais amado do mundo, feito com caju do Ceará, do Piauí e do Rio
          Grande do Norte.
        </p>
        <div className={`${styles.actions} sg-rv d4`}>
          <a href="#sabores" className="sg-btn">
            Conheça os sabores
          </a>
          <a href="#historia" className="sg-btn ghost">
            Nossa história
          </a>
        </div>
      </div>

      <div className={styles.art}>
        <div className={`${styles.layer} sg-rv pop d2`}>
          <div className={styles.sun} aria-hidden="true" />
        </div>
        <div className={`${styles.layer} sg-rv turn d3`}>
          <div className={styles.arc} aria-hidden="true" />
        </div>
        <div className={`${styles.layer} sg-rv from-l d5`}>
          <Image
            className={styles.canLeft}
            src={cajuLata}
            alt="Lata de São Geraldo Caju, 350 ml"
            sizes="200px"
            loading="eager"
          />
        </div>
        <div className={`${styles.layer} sg-rv from-r d5`}>
          <Image
            className={styles.canRight}
            src={zeroLata}
            alt="Lata de São Geraldo Caju Zero adição de açúcar, 350 ml"
            sizes="200px"
            loading="eager"
          />
        </div>
        <div className={`${styles.layer} sg-rv up d3`}>
          <Image
            ref={heroBottleRef}
            className={`${styles.bottle} ${pourOn ? "sg-hide" : ""}`}
            src={caju2l}
            alt="Garrafa de São Geraldo Caju, 2 litros"
            sizes="(max-width: 960px) 280px, 400px"
            loading="eager"
            fetchPriority="high"
          />
        </div>
        <div className={`${styles.layer} ${styles.badgeLayer} sg-rv pop d6`}>
          <div className={styles.badge}>
            <span className={styles.badgeValue}>5,00%</span>
            <span className={styles.badgeLabel}>de fruta</span>
          </div>
        </div>
      </div>
    </section>
  );
}
