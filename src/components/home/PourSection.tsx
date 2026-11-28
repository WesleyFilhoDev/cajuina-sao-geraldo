"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import caju2l from "@/assets/products/caju-2l.webp";
import garrafaServir from "@/assets/pour/garrafa-servir.webp";
import tampinha from "@/assets/pour/tampinha.webp";
import { Deco, type DecoItem } from "@/components/ui/Deco";
import { decoImages as d } from "@/components/ui/decoImages";
import { useHome } from "./HomeShell";
import { PourGlass } from "./PourGlass";
import styles from "./PourSection.module.css";

const POUR_DECO: DecoItem[] = [
  { src: d.cajuVermelho, tone: "caju", motion: "floatA", right: "5%", top: "12%", width: 58, delay: -2 },
  { src: d.cajuAmarelo, tone: "caju", motion: "floatB", left: "44%", top: "8%", width: 46, delay: -1 },
  { src: d.folhaCajueiro, tone: "caju", motion: "floatC", left: "3%", bottom: "10%", width: 70, delay: -3 },
  { src: d.chapeuTinta, tone: "ink", motion: "floatB", left: "3%", top: "8%", width: 92, delay: -5 },
  { src: d.mandacaruTinta, tone: "ink", motion: "floatC", right: "2%", bottom: "4%", width: 72, delay: -6 },
  { src: d.estrelaTinta, tone: "ink", motion: "floatA", left: "40%", bottom: "16%", width: 24, delay: -2 },
];

/* Geometria da garrafa (imagem 500×800): boca em (48,9%, 5,1%) e proporção largura/altura. */
const MOUTH_X = 0.489;
const MOUTH_Y = 0.051;
const BOTTLE_RATIO = 0.625;
/** Inclinação da garrafa ao servir (graus). */
const POUR_ANGLE = -112;
/** Tempo extra de quadros logo que a cena liga, para acompanhar o topo assentando. */
const SETTLE_MS = 1600;

/* Copo no viewBox 0 0 200 254: fundo do líquido em y=228, borda útil em y=52. */
const GLASS_VIEW_HEIGHT = 254;
const LIQUID_BOTTOM_Y = 228;
const LIQUID_RANGE = 176;
const MAX_FILL = 0.86;

type Pose = { x: number; y: number; h: number; r: number };

const clamp01 = (value: number) => (value < 0 ? 0 : value > 1 ? 1 : value);
const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
const mix = (from: Pose, to: Pose, t: number): Pose => ({
  x: from.x + (to.x - from.x) * t,
  y: from.y + (to.y - from.y) * t,
  h: from.h + (to.h - from.h) * t,
  r: from.r + (to.r - from.r) * t,
});

/** Deslocamento da boca da garrafa em relação ao centro, já com a rotação. */
function mouthOffset(height: number, degrees: number): [number, number] {
  const radians = (degrees * Math.PI) / 180;
  const sin = Math.sin(radians);
  const cos = Math.cos(radians);
  const dx = (MOUTH_X - 0.5) * BOTTLE_RATIO * height;
  const dy = (MOUTH_Y - 0.5) * height;
  return [dx * cos - dy * sin, dx * sin + dy * cos];
}

/**
 * Etapas da legenda: 0 = garrafa ainda vindo do topo, 1 = parada ao lado do copo,
 * 2 = inclinando, 3 = servindo, 4 = de volta, copo cheio.
 */
type PourStep = 0 | 1 | 2 | 3 | 4;

/**
 * "Virou, serviu, sorriu.": ao rolar, a garrafa do topo desce até o copo,
 * perde a tampinha, serve e volta. A seção fica presa na tela por 3 alturas de janela.
 */
export function PourSection() {
  const { pourOn, heroBottleRef } = useHome();
  const [step, setStep] = useState<PourStep>(0);

  const sectionRef = useRef<HTMLElement>(null);
  const glassRef = useRef<HTMLDivElement>(null);
  const travelerRef = useRef<HTMLDivElement>(null);
  const capRef = useRef<HTMLImageElement>(null);
  const streamRef = useRef<HTMLDivElement>(null);
  const liquidRef = useRef<SVGRectElement>(null);
  const liquidClipRef = useRef<SVGRectElement>(null);
  const surfaceRef = useRef<SVGEllipseElement>(null);
  const foamRef = useRef<SVGGElement>(null);
  const stepRef = useRef<PourStep>(0);

  useEffect(() => {
    if (!pourOn) return;

    let scheduledFrame = 0;
    let idleFrame = 0;
    let settleFrame = 0;

    const frame = () => {
      const hero = heroBottleRef.current;
      const section = sectionRef.current;
      const glass = glassRef.current;
      const traveler = travelerRef.current;
      if (!hero || !section || !glass || !traveler) return;

      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;
      const scrollY = window.scrollY;
      const sectionRect = section.getBoundingClientRect();
      const glassRect = glass.getBoundingClientRect();
      const heroRect = hero.getBoundingClientRect();

      // a: do topo da página até a seção encostar no topo. b: progresso dentro da seção presa.
      const sectionTop = sectionRect.top + scrollY;
      const a = sectionTop > 1 ? clamp01(scrollY / sectionTop) : 1;
      const b = clamp01(-sectionRect.top / Math.max(1, sectionRect.height - viewportHeight));

      const scale = viewportWidth < 700 ? 1.45 : viewportWidth < 1300 ? 1.55 : 1.75;
      const pourHeight = glassRect.height * scale;

      const resting: Pose = {
        x: glassRect.right + 0.147 * pourHeight + glassRect.width * 0.06,
        y: glassRect.bottom - pourHeight / 2,
        h: pourHeight,
        r: 0,
      };
      const fromHero: Pose = {
        x: heroRect.left + heroRect.width / 2,
        y: heroRect.top + heroRect.height / 2,
        h: heroRect.height,
        r: 0,
      };
      const mouthAtRest = mouthOffset(pourHeight, POUR_ANGLE);
      const glassMouth: [number, number] = [
        glassRect.left + glassRect.width * 0.5,
        glassRect.top - glassRect.height * 0.1,
      ];
      const pouring: Pose = {
        x: glassMouth[0] - mouthAtRest[0],
        y: glassMouth[1] - mouthAtRest[1],
        h: pourHeight,
        r: POUR_ANGLE,
      };

      let pose: Pose;
      let capProgress = 0;
      let fill = 0;
      let streamIn = 0;
      let streamOut = 0;

      if (a < 1) {
        pose = mix(fromHero, resting, easeInOut(a));
        pose.r = -8 * Math.sin(Math.PI * a);
      } else {
        const tilt = easeInOut(clamp01((b - 0.08) / 0.2));
        const back = easeInOut(clamp01((b - 0.8) / 0.12));
        pose = back > 0 ? mix(pouring, resting, back) : mix(resting, pouring, tilt);
        pose.y -= 0.08 * pourHeight * Math.sin(Math.PI * (back > 0 ? back : tilt));
        capProgress = clamp01((b - 0.02) / 0.1);
        fill = MAX_FILL * easeInOut(clamp01((b - 0.3) / 0.5));
        streamIn = clamp01((b - 0.27) / 0.04);
        streamOut = clamp01((b - 0.79) / 0.04);
      }

      const width = pose.h * BOTTLE_RATIO;
      traveler.style.width = `${width}px`;
      traveler.style.height = `${pose.h}px`;
      traveler.style.transform = `translate(${pose.x - width / 2}px, ${pose.y - pose.h / 2}px) rotate(${pose.r}deg)`;

      const cap = capRef.current;
      if (cap) {
        cap.style.transform = `translate(${capProgress * 150}%, ${-capProgress * 280}%) rotate(${capProgress * 280}deg)`;
        cap.style.opacity = String(1 - capProgress * capProgress);
      }

      const surfaceY = LIQUID_BOTTOM_Y - fill * LIQUID_RANGE;
      const surfaceViewportY = glassRect.top + glassRect.height * (surfaceY / GLASS_VIEW_HEIGHT);

      const stream = streamRef.current;
      if (stream) {
        if (a >= 1 && streamIn > 0 && streamOut < 1) {
          const mouth = mouthOffset(pose.h, pose.r);
          const mouthX = pose.x + mouth[0];
          const mouthY = pose.y + mouth[1];
          const top = mouthY + (surfaceViewportY - mouthY) * streamOut;
          const bottom = mouthY + (surfaceViewportY - mouthY) * streamIn;
          const streamWidth = Math.max(4, glassRect.width * 0.055) * (1 - 0.45 * streamOut);
          stream.style.width = `${streamWidth}px`;
          stream.style.height = `${Math.max(0, bottom - top)}px`;
          stream.style.transform = `translate(${mouthX - streamWidth / 2}px, ${top}px)`;
          stream.style.opacity = "1";
        } else {
          stream.style.opacity = "0";
          stream.style.height = "0px";
        }
      }

      // Raio da superfície acompanha o copo, que afina para baixo.
      const surfaceRadius = 100 - (18 + (22 * (surfaceY - 12)) / 216);
      liquidRef.current?.setAttribute("y", String(surfaceY));
      liquidRef.current?.setAttribute("height", String(Math.max(0, 230 - surfaceY)));
      liquidClipRef.current?.setAttribute("y", String(surfaceY));
      if (surfaceRef.current) {
        surfaceRef.current.setAttribute("cy", String(surfaceY));
        surfaceRef.current.setAttribute("rx", String(surfaceRadius));
        surfaceRef.current.setAttribute("opacity", fill > 0.01 ? "1" : "0");
      }
      if (foamRef.current) {
        foamRef.current.setAttribute("transform", `translate(0 ${surfaceY})`);
        foamRef.current.setAttribute("opacity", fill > 0.02 ? "1" : "0");
      }

      const nextStep: PourStep = a < 0.97 ? 0 : b < 0.08 ? 1 : b < 0.3 ? 2 : b < 0.8 ? 3 : 4;
      if (nextStep !== stepRef.current) {
        stepRef.current = nextStep;
        setStep(nextStep);
      }

      // Enquanto a garrafa está no topo ela segue a garrafa flutuando: um quadro por vez.
      if (a < 1 && !idleFrame) {
        idleFrame = requestAnimationFrame(() => {
          idleFrame = 0;
          frame();
        });
      }
    };

    const schedule = () => {
      if (scheduledFrame) return;
      scheduledFrame = requestAnimationFrame(() => {
        scheduledFrame = 0;
        frame();
      });
    };

    const settleUntil = performance.now() + SETTLE_MS;
    const settle = () => {
      frame();
      settleFrame = performance.now() < settleUntil ? requestAnimationFrame(settle) : 0;
    };
    settleFrame = requestAnimationFrame(settle);

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(scheduledFrame);
      cancelAnimationFrame(idleFrame);
      cancelAnimationFrame(settleFrame);
    };
  }, [pourOn, heroBottleRef]);

  return (
    <>
      <section
        id="servir"
        ref={sectionRef}
        className={`${styles.pour} ${pourOn ? styles.on : ""}`}
        data-step={pourOn ? step : undefined}
        aria-label="São Geraldo servido no copo americano"
      >
        <div className={`${styles.stage} sg-has-deco`}>
          <Deco items={POUR_DECO} />
          <div className={styles.inner}>
            <div className={styles.copy}>
              <h2 className={styles.title}>
                <span className={`${styles.caption} ${styles.word} ${styles.w1}`}>Virou,</span>{" "}
                <span className={`${styles.caption} ${styles.word} ${styles.w2}`}>serviu,</span>{" "}
                <span className={`${styles.caption} ${styles.word} ${styles.w3}`}>sorriu.</span>
              </h2>
              <p className={`${styles.caption} ${styles.end} ${styles.text}`}>
                Tem coisa que não precisa de explicação.
              </p>
              <a href="#sabores" className={`sg-btn ${styles.caption} ${styles.end} ${styles.cta}`}>
                Conheça os sabores
              </a>
            </div>
            <div className={styles.column}>
              <div className={styles.halo} aria-hidden="true" />
              <div className={styles.shelf} aria-hidden="true" />
              <div ref={glassRef} className={styles.glass}>
                <PourGlass
                  liquidRef={liquidRef}
                  liquidClipRef={liquidClipRef}
                  surfaceRef={surfaceRef}
                  foamRef={foamRef}
                />
              </div>
              <Image
                className={styles.staticBottle}
                src={caju2l}
                alt="Garrafa de São Geraldo Caju, 2 litros"
                sizes="(max-width: 960px) 240px, 360px"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Garrafa que viaja do topo até o copo, e o jato. Ficam no DOM para já estarem carregados. */}
      <div ref={travelerRef} className={`${styles.traveler} ${pourOn ? "" : styles.off}`} aria-hidden="true">
        <Image
          className={styles.travelerBottle}
          src={garrafaServir}
          alt=""
          sizes="(max-width: 960px) 260px, 420px"
          loading="eager"
        />
        <Image ref={capRef} className={styles.travelerCap} src={tampinha} alt="" sizes="80px" loading="eager" />
      </div>
      <div ref={streamRef} className={`${styles.stream} ${pourOn ? "" : styles.off}`} aria-hidden="true" />
    </>
  );
}
