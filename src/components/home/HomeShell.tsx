"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";
import { prefersReducedMotion, usePrefersReducedMotion, useViewportFitsPour } from "@/lib/motion";
import type { RevealState } from "@/hooks/useReveal";
import styles from "./HomeShell.module.css";

/** Quando o conteúdo do topo começa a entrar (ms desde o início da abertura). */
const HERO_IN_AT = 2900;
/** Quando a abertura sai de cena e a página destrava. */
const INTRO_END_AT = 3650;
/** Pausa antes de reiniciar a abertura, para o navegador recomeçar as animações. */
const REPLAY_DELAY = 40;

type HomeContextValue = {
  /** A abertura (marca se montando) está na tela. */
  intro: boolean;
  /** Estado de revelação do cabeçalho e do topo. */
  heroReveal: RevealState;
  /** A cena da garrafa servindo o copo está ativa. */
  pourOn: boolean;
  reducedMotion: boolean;
  replayIntro: () => void;
  /** Garrafa do topo: a cena do copo parte dela. */
  heroBottleRef: RefObject<HTMLImageElement | null>;
};

const HomeContext = createContext<HomeContextValue | null>(null);

export function useHome(): HomeContextValue {
  const value = useContext(HomeContext);
  if (!value) throw new Error("useHome precisa estar dentro de <HomeShell>.");
  return value;
}

type HomeShellProps = {
  loader: ReactNode;
  children: ReactNode;
};

export function HomeShell({ loader, children }: HomeShellProps) {
  const reducedMotion = usePrefersReducedMotion();
  const viewportFitsPour = useViewportFitsPour();

  const [introRunning, setIntroRunning] = useState(true);
  const [heroEntered, setHeroEntered] = useState(false);
  const [heroAnimated, setHeroAnimated] = useState(true);
  const timers = useRef<number[]>([]);
  const heroBottleRef = useRef<HTMLImageElement | null>(null);

  const clearTimers = useCallback(() => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
  }, []);

  const scheduleIntroEnd = useCallback(() => {
    timers.current.push(window.setTimeout(() => setHeroEntered(true), HERO_IN_AT));
    timers.current.push(window.setTimeout(() => setIntroRunning(false), INTRO_END_AT));
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    scheduleIntroEnd();
    return clearTimers;
  }, [reducedMotion, scheduleIntroEnd, clearTimers]);

  const replayIntro = useCallback(() => {
    if (prefersReducedMotion()) return;
    clearTimers();
    setHeroAnimated(true);
    setIntroRunning(false);
    setHeroEntered(false);
    timers.current.push(
      window.setTimeout(() => {
        setIntroRunning(true);
        scheduleIntroEnd();
      }, REPLAY_DELAY),
    );
  }, [clearTimers, scheduleIntroEnd]);

  const intro = introRunning && !reducedMotion;
  const heroIn = heroEntered || reducedMotion;
  const heroArmed = heroAnimated && !reducedMotion;
  const heroReveal: RevealState = heroIn ? (heroArmed ? "in" : "idle") : "armed";
  const pourOn = viewportFitsPour && !reducedMotion && !intro;

  const value = useMemo<HomeContextValue>(
    () => ({ intro, heroReveal, pourOn, reducedMotion, replayIntro, heroBottleRef }),
    [intro, heroReveal, pourOn, reducedMotion, replayIntro],
  );

  return (
    <HomeContext.Provider value={value}>
      <div className={`${styles.root} ${intro ? styles.locked : ""}`} data-sg-root="">
        {intro ? loader : null}
        <div className={`${styles.home} ${intro ? styles.rising : ""}`} data-sg-home="">
          {children}
        </div>
      </div>
    </HomeContext.Provider>
  );
}
