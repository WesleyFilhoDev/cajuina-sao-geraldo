"use client";

import Image from "next/image";
import { useCallback, useEffect, useEffectEvent, useRef, useState } from "react";
import { Deco, type DecoItem } from "@/components/ui/Deco";
import { decoImages as d } from "@/components/ui/decoImages";
import { FLAVORS, type Flavor, type FlavorId, type SizeId } from "@/data/flavors";
import { useReveal } from "@/hooks/useReveal";
import { prefersReducedMotion } from "@/lib/motion";
import { useHome } from "./HomeShell";
import styles from "./Flavors.module.css";

const FLAVORS_DECO: DecoItem[] = [
  { src: d.cajuAmarelo, tone: "caju", motion: "floatA", right: "1%", top: "2%", width: 60, delay: -2 },
  { src: d.cajuVermelho, tone: "caju", motion: "floatB", left: "42%", top: "1%", width: 48, delay: -4 },
  { src: d.solTinta, tone: "ink", motion: "spin", left: "-2%", top: "-1%", width: 116 },
  { src: d.passaroTinta, tone: "ink", motion: "floatB", right: "24%", top: "7%", width: 80, delay: -1 },
  { src: d.estrelaTinta, tone: "ink", motion: "floatC", left: "30%", bottom: "2%", width: 26, delay: -3 },
  { src: d.coroaDeFradeTinta, tone: "ink", motion: "floatA", right: "3%", bottom: "1%", width: 62, delay: -5 },
  { src: d.folhaCajueiro, tone: "caju", motion: "floatB", left: "2%", bottom: "3%", width: 64, delay: -2 },
];

/** A cada segundo um card (em rodízio) mostra o próximo tamanho. */
const ROTATE_EVERY_MS = 1000;
/** Depois que a pessoa mexe num card, ele fica parado por este tempo. */
const PAUSE_AFTER_INTERACTION_MS = 9000;

type SizeMap = Record<FlavorId, SizeId>;

const INITIAL_SIZES = Object.fromEntries(FLAVORS.map((f) => [f.id, f.defaultSize])) as SizeMap;

function nextSize(flavor: Flavor, current: SizeId): SizeId {
  const index = flavor.sizes.findIndex((size) => size.id === current);
  return flavor.sizes[(index + 1) % flavor.sizes.length].id;
}

export function Flavors() {
  const { intro } = useHome();
  const sectionRef = useReveal<HTMLElement>();
  const [sizes, setSizes] = useState<SizeMap>(INITIAL_SIZES);

  const hovering = useRef<Partial<Record<FlavorId, boolean>>>({});
  const pausedUntil = useRef<Partial<Record<FlavorId, number>>>({});
  const sectionVisible = useRef(false);
  const turn = useRef(0);

  const pause = useCallback((id: FlavorId) => {
    pausedUntil.current[id] = Date.now() + PAUSE_AFTER_INTERACTION_MS;
  }, []);

  const rotate = useEffectEvent(() => {
    if (!sectionVisible.current || intro || document.hidden) return;
    const flavor = FLAVORS[turn.current % FLAVORS.length];
    turn.current += 1;
    if (hovering.current[flavor.id] || (pausedUntil.current[flavor.id] ?? 0) > Date.now()) return;
    setSizes((current) => ({ ...current, [flavor.id]: nextSize(flavor, current[flavor.id]) }));
  });

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const section = sectionRef.current;
    let observer: IntersectionObserver | undefined;
    if (section && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        ([entry]) => {
          sectionVisible.current = entry.isIntersecting;
        },
        { threshold: 0.25 },
      );
      observer.observe(section);
    } else {
      sectionVisible.current = true;
    }

    const timer = window.setInterval(() => rotate(), ROTATE_EVERY_MS);
    return () => {
      window.clearInterval(timer);
      observer?.disconnect();
    };
  }, [sectionRef]);

  return (
    <section id="sabores" ref={sectionRef} className={`${styles.section} sg-has-deco`}>
      <Deco items={FLAVORS_DECO} />

      <div className={styles.head}>
        <h2 className={`${styles.title} sg-rv from-l`}>Escolha o seu sabor</h2>
        <p className={`${styles.intro} sg-rv from-r d1`}>
          Caju tradicional, caju zero adição de açúcar e laranja — em garrafinha, lata ou no
          tamanho da mesa toda.
        </p>
      </div>

      <div className={styles.grid}>
        {FLAVORS.map((flavor, index) => (
          <div key={flavor.id} className={`${styles.slot} sg-rv d${2 + index * 2}`}>
            <FlavorCard
              flavor={flavor}
              selected={sizes[flavor.id]}
              onPick={(size) => {
                pause(flavor.id);
                setSizes((current) => ({ ...current, [flavor.id]: size }));
              }}
              onEnter={() => {
                hovering.current[flavor.id] = true;
              }}
              onLeave={() => {
                hovering.current[flavor.id] = false;
                pause(flavor.id);
              }}
            />
          </div>
        ))}
      </div>
    </section>
  );
}

type FlavorCardProps = {
  flavor: Flavor;
  selected: SizeId;
  onPick: (size: SizeId) => void;
  onEnter: () => void;
  onLeave: () => void;
};

function FlavorCard({ flavor, selected, onPick, onEnter, onLeave }: FlavorCardProps) {
  return (
    <article
      className={styles.card}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onFocus={onEnter}
      onBlur={onLeave}
    >
      <div className={`${styles.panel} ${styles[flavor.id]}`}>
        {flavor.sizes.map((size) => {
          const on = size.id === selected;
          return (
            <Image
              key={size.id}
              className={`${styles.shot} ${on ? styles.shotOn : ""}`}
              src={size.image}
              alt={size.alt}
              aria-hidden={!on}
              sizes="180px"
            />
          );
        })}
      </div>

      <div className={styles.body}>
        <p className={styles.kicker}>{flavor.kicker}</p>
        <h3 className={styles.name}>{flavor.name}</h3>
        <p className={styles.description}>{flavor.description}</p>
        <div className={styles.pills} role="group" aria-label={`Tamanhos de ${flavor.name}`}>
          {flavor.sizes.map((size) => {
            const on = size.id === selected;
            return (
              <button
                key={size.id}
                type="button"
                className={`${styles.pill} ${on ? styles.pillOn : ""}`}
                aria-pressed={on}
                onClick={() => onPick(size.id)}
              >
                {size.label}
              </button>
            );
          })}
        </div>
        {flavor.note ? <p className={styles.note}>{flavor.note}</p> : null}
      </div>
    </article>
  );
}
