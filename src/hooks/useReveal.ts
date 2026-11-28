"use client";

import { useEffect, useEffectEvent, useRef } from "react";
import { useHome } from "@/components/home/HomeShell";
import { prefersReducedMotion } from "@/lib/motion";

/**
 * `idle`: sem animação (conteúdo visível).
 * `armed`: escondido, esperando entrar na tela.
 * `in`: entrou na tela e foi revelado.
 */
export type RevealState = "idle" | "armed" | "in";

type RevealOptions = {
  threshold?: number;
  rootMargin?: string;
  /** Se o elemento já está acima desta fração da janela ao montar, ele não anima. */
  inViewRatio?: number;
  /** Durante a abertura tudo é armado, mesmo o que já estaria na tela. */
  armDuringIntro?: boolean;
  onEnter?: () => void;
};

/**
 * Revela o conteúdo marcado com `.sg-rv` quando o contêiner entra na tela.
 * O estado vai para o atributo `data-reveal` direto no DOM, sem re-renderizar.
 */
export function useReveal<T extends HTMLElement>({
  threshold = 0.15,
  rootMargin = "0px 0px -8% 0px",
  inViewRatio = 0.9,
  armDuringIntro = true,
  onEnter,
}: RevealOptions = {}) {
  const ref = useRef<T | null>(null);
  const { intro } = useHome();

  const startsInView = useEffectEvent((element: T) => {
    if (intro && armDuringIntro) return false;
    const rect = element.getBoundingClientRect();
    return rect.top < window.innerHeight * inViewRatio && rect.bottom > 0;
  });
  const handleEnter = useEffectEvent(() => onEnter?.());

  useEffect(() => {
    const element = ref.current;
    if (!element || prefersReducedMotion() || !("IntersectionObserver" in window)) return;
    if (startsInView(element)) return;

    element.dataset.reveal = "armed";
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        element.dataset.reveal = "in";
        handleEnter();
      },
      { threshold, rootMargin },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return ref;
}
