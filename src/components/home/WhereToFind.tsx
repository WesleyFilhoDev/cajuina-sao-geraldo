"use client";

import { Deco, type DecoItem } from "@/components/ui/Deco";
import { decoImages as d } from "@/components/ui/decoImages";
import { useReveal } from "@/hooks/useReveal";
import styles from "./WhereToFind.module.css";

const WHERE_DECO: DecoItem[] = [
  { src: d.passaroTinta, tone: "ink", motion: "floatB", left: "30%", top: "6%", width: 70, delay: -2 },
  { src: d.cajuVermelho, tone: "caju", motion: "floatA", right: "31%", bottom: "8%", width: 48, delay: -1 },
  { src: d.mandacaruTinta, tone: "ink", motion: "floatC", right: "1%", bottom: "-4%", width: 78, delay: -3 },
  { src: d.estrelaTinta, tone: "ink", motion: "floatA", left: "2%", bottom: "10%", width: 24, delay: -2 },
];

export function WhereToFind() {
  const sectionRef = useReveal<HTMLElement>();

  return (
    <section id="onde-encontrar" ref={sectionRef} className={`${styles.section} sg-has-deco`}>
      <Deco items={WHERE_DECO} />
      <div className={styles.inner}>
        <div className={`${styles.copy} sg-rv from-l`}>
          <h2 className={styles.title}>Onde encontrar</h2>
          <p className={styles.text}>
            Digite sua cidade e veja os pontos de venda São Geraldo mais perto de você.
          </p>
        </div>
        {/* A busca ainda não tem fonte de dados: o envio fica parado até ligarmos uma. */}
        <form
          role="search"
          className={`${styles.search} sg-rv from-r d2`}
          onSubmit={(event) => event.preventDefault()}
        >
          <label htmlFor="sg-cidade" className={styles.label}>
            Sua cidade
          </label>
          <input
            id="sg-cidade"
            name="cidade"
            className={styles.input}
            type="text"
            placeholder="Ex.: Fortaleza, CE"
            autoComplete="address-level2"
          />
          <button type="submit" className="sg-btn dark">
            Buscar
          </button>
        </form>
      </div>
    </section>
  );
}
