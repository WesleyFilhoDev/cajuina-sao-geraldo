import type { RevealState } from "@/hooks/useReveal";

/** Valor do atributo `data-reveal` para um estado controlado pelo React. */
export function revealAttr(state: RevealState): RevealState | undefined {
  return state === "idle" ? undefined : state;
}
