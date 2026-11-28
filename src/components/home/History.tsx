"use client";

import { useEffect, useState } from "react";
import { Deco, type DecoItem } from "@/components/ui/Deco";
import { decoImages as d } from "@/components/ui/decoImages";
import { useReveal } from "@/hooks/useReveal";
import { HortoPrint } from "./HortoPrint";
import styles from "./History.module.css";

const HISTORY_DECO: DecoItem[] = [
  { src: d.cajuVermelho, tone: "caju", motion: "floatA", left: "47%", top: "9%", width: 54, delay: -1 },
  { src: d.cajuAmarelo, tone: "caju", motion: "floatB", left: "2%", top: "5%", width: 46, delay: -3 },
  { src: d.folhaCajueiro, tone: "caju", motion: "floatC", right: "3%", top: "4%", width: 60, delay: -2 },
  { src: d.estrelaTinta, tone: "ink", motion: "floatA", left: "44%", bottom: "24%", width: 22, delay: -4 },
];

const COUNT_UP_MS = 1600;

export function History() {
  const [counting, setCounting] = useState(false);
  // 1 = números finais. Fica assim sem JS, com menos movimento ou se a seção já estava na tela.
  const [progress, setProgress] = useState(1);

  const sectionRef = useReveal<HTMLElement>({
    threshold: 0.18,
    rootMargin: "0px",
    inViewRatio: 0.85,
    armDuringIntro: false,
    onEnter: () => setCounting(true),
  });

  useEffect(() => {
    if (!counting) return;
    let frame = 0;
    let start = 0;
    const tick = (now: number) => {
      if (!start) start = now;
      const value = Math.min(1, (now - start) / COUNT_UP_MS);
      setProgress(value);
      if (value < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [counting]);

  const eased = 1 - Math.pow(1 - progress, 3);
  const year = Math.round(1950 + 26 * eased);
  const area = Math.round(33 * eased);

  return (
    <section
      id="historia"
      ref={sectionRef}
      className={`${styles.section} sg-has-deco sg-reveal-soft`}
    >
      <Deco items={HISTORY_DECO} />
      <div className={styles.serrilha} aria-hidden="true" />

      <div className={styles.inner}>
        <div className={styles.text}>
          <p className={`${styles.eyebrow} sg-rv`}>Nossa história · Cariri cearense</p>
          <h2 className={`${styles.title} sg-rv d1`}>Nascida no Cariri, na terra do Padre Cícero</h2>
          <p className={`${styles.paragraph} sg-rv d2`}>
            Tudo começou nos anos 50, numa pequena fábrica de bebidas no centro de Juazeiro do
            Norte — a terra do Padre Cícero, no coração do sertão cearense. Em 1976, a empresa
            passou a se chamar Cajuína São Geraldo, e o caju virou a nossa assinatura.
          </p>
          <p className={`${styles.paragraph} sg-rv d3`}>
            Hoje o caju chega de produtores do Ceará, do Piauí e do Rio Grande do Norte e é
            processado na nossa fábrica, no Cariri. E a tradição continua em casa: a fábrica recebe
            romeiros e grupos de reisado.
          </p>

          <dl className={styles.stats}>
            <div className={`${styles.stat} sg-rv d3`}>
              <dt className={styles.statLabel}>ano em que nasceu o nome Cajuína São Geraldo</dt>
              <dd className={styles.statValue}>{year}</dd>
            </div>
            <div className={`${styles.stat} sg-rv d4`}>
              <dt className={styles.statLabel}>de parque industrial em Juazeiro do Norte</dt>
              <dd className={styles.statValue}>{area} mil m²</dd>
            </div>
            <div className={`${styles.stat} sg-rv d5`}>
              <dt className={styles.statLabel}>fornecem o caju: CE, PI e RN</dt>
              <dd className={styles.statValue}>3 estados</dd>
            </div>
            <div className={`${styles.stat} sg-rv d6`}>
              <dt className={styles.statLabel}>
                que mais representa o Ceará — Anuário do Ceará 2025–2026 (Datafolha)
              </dt>
              <dd className={styles.statValue}>2ª marca</dd>
            </div>
          </dl>
        </div>

        <HortoPrint className="sg-rv from-r d2" />
      </div>

      <div className={styles.sertao} aria-hidden="true" />
    </section>
  );
}
