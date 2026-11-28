"use client";

import Image from "next/image";
import logo from "@/assets/brand/logo.webp";
import { Deco, type DecoItem } from "@/components/ui/Deco";
import { decoImages as d } from "@/components/ui/decoImages";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { SITE } from "@/data/site";
import { useReveal } from "@/hooks/useReveal";
import styles from "./SiteFooter.module.css";

const FOOTER_DECO: DecoItem[] = [
  { src: d.solCreme, tone: "cream", motion: "spin", right: "-3%", top: "-12%", width: 170 },
  { src: d.mandacaruCreme, tone: "cream", motion: "floatC", left: "1%", bottom: "0", width: 88, delay: -2 },
  { src: d.chapeuCreme, tone: "cream", motion: "floatB", right: "34%", bottom: "6%", width: 92, delay: -4 },
  { src: d.estrelaCreme, tone: "cream", motion: "floatA", left: "26%", top: "8%", width: 22, delay: -1 },
  { src: d.estrelaCreme, tone: "cream", motion: "floatC", right: "14%", bottom: "30%", width: 18, delay: -3 },
  { src: d.cajuAmarelo, tone: "caju", motion: "floatA", right: "5%", bottom: "16%", width: 50, delay: -2 },
  { src: d.cajuVermelho, tone: "caju", motion: "floatB", left: "31%", bottom: "12%", width: 44, delay: -5 },
  { src: d.passaroCreme, tone: "cream", motion: "floatB", left: "52%", top: "6%", width: 70, delay: -3 },
];

export function SiteFooter() {
  const footerRef = useReveal<HTMLElement>();

  return (
    <footer id="contato" ref={footerRef} className={`${styles.footer} sg-has-deco`}>
      <Deco items={FOOTER_DECO} />
      <div className={styles.inner}>
        <div className={styles.columns}>
          <div className={`${styles.brand} sg-rv`}>
            <Image className={styles.logo} src={logo} alt="São Geraldo" sizes="200px" />
            <p className={styles.about}>
              O refrigerante de caju mais amado do mundo, feito em Juazeiro do Norte, no Cariri
              cearense.
            </p>
          </div>

          <nav className={`${styles.column} ${styles.navColumn} sg-rv d2`} aria-label="Rodapé">
            <p className={styles.heading}>Institucional</p>
            <a href="#historia">Nossa história</a>
            <a href="#sabores">Sabores</a>
            <a href="#onde-encontrar">Onde encontrar</a>
            <a href={SITE.careersHref}>Trabalhe conosco</a>
          </nav>

          <div className={`${styles.column} ${styles.contactColumn} sg-rv d3`}>
            <p className={styles.heading}>Fale com a gente</p>
            <address className={styles.address}>
              {SITE.address.map((line, index) => (
                <span key={line}>
                  {index > 0 ? <br /> : null}
                  {line}
                </span>
              ))}
            </address>
            <a href={SITE.email.href}>{SITE.email.label}</a>
            <a href={SITE.phone.href}>{SITE.phone.label}</a>
          </div>

          <div className={`${styles.column} ${styles.socialColumn} sg-rv d4`}>
            <p className={styles.heading}>Siga</p>
            <div className={styles.socialList}>
              {SITE.social.map((item) => (
                <a key={item.network} href={item.href} className={styles.social} aria-label={item.label}>
                  <SocialIcon network={item.network} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className={`${styles.bottom} sg-rv d5`}>
          <p className={styles.copyright}>© 2026 Cajuína São Geraldo. Todos os direitos reservados.</p>
          <a href={SITE.privacyPolicyHref} className={styles.bottomLink}>
            Política de privacidade
          </a>
        </div>
      </div>
    </footer>
  );
}
