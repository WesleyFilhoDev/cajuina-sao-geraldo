"use client";

import Image from "next/image";
import logo from "@/assets/brand/logo.webp";
import { useHome } from "./HomeShell";
import { revealAttr } from "./reveal";
import styles from "./SiteHeader.module.css";

export function SiteHeader() {
  const { heroReveal, replayIntro } = useHome();

  return (
    <header className={styles.header} data-reveal={revealAttr(heroReveal)}>
      <button
        type="button"
        className={`${styles.logoButton} sg-rv down`}
        onClick={replayIntro}
        aria-label="São Geraldo — rever a abertura"
      >
        <Image className={styles.logo} src={logo} alt="" sizes="107px" loading="eager" />
      </button>
      <nav className={`${styles.nav} sg-rv down d2`} aria-label="Principal">
        <a className={styles.link} href="#sabores">
          Sabores
        </a>
        <a className={styles.link} href="#historia">
          Nossa história
        </a>
        <a className={styles.link} href="#contato">
          Contato
        </a>
        <a className={`sg-btn small ${styles.cta}`} href="#onde-encontrar">
          Onde encontrar
        </a>
      </nav>
    </header>
  );
}
