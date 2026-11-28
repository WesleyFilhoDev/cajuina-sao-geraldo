"use client";

import { useSyncExternalStore } from "react";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

/** A cena do copo só roda em janelas de até 1800px de altura. */
const MAX_POUR_VIEWPORT_HEIGHT = 1800;

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function subscribeReducedMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/** `true` quando a pessoa pediu menos movimento no sistema. No servidor é sempre `false`. */
export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(subscribeReducedMotion, prefersReducedMotion, () => false);
}

function subscribeResize(onChange: () => void) {
  window.addEventListener("resize", onChange);
  return () => window.removeEventListener("resize", onChange);
}

function viewportFitsPour(): boolean {
  const height = window.innerHeight || 0;
  return height > 0 && height <= MAX_POUR_VIEWPORT_HEIGHT;
}

/** Se a janela tem altura para a cena do copo. No servidor é sempre `false`. */
export function useViewportFitsPour(): boolean {
  return useSyncExternalStore(subscribeResize, viewportFitsPour, () => false);
}
