import Image, { type StaticImageData } from "next/image";
import cajuLata from "@/assets/products/caju-lata.webp";
import asaBranca from "@/assets/horto/asa-branca.svg";
import caju1 from "@/assets/horto/caju-1.svg";
import caju2 from "@/assets/horto/caju-2.svg";
import caju3 from "@/assets/horto/caju-3.svg";
import estrelasA from "@/assets/horto/estrelas-a.svg";
import estrelasB from "@/assets/horto/estrelas-b.svg";
import estrelasC from "@/assets/horto/estrelas-c.svg";
import horto from "@/assets/horto/horto.svg";
import lua from "@/assets/horto/lua.svg";
import nuvem from "@/assets/horto/nuvem.svg";
import sol from "@/assets/horto/sol.svg";
import styles from "./History.module.css";

type Piece = {
  src: StaticImageData;
  className: string;
  left: string;
  top: string;
  width: string;
};

/** Peças animadas por cima da xilogravura, posicionadas em % da gravura. */
const SKY: Piece[] = [
  { src: sol, className: styles.sol, left: "5%", top: "4.444%", width: "36%" },
  { src: lua, className: styles.lua, left: "66.667%", top: "6.944%", width: "22.667%" },
  { src: estrelasA, className: styles.estrelas, left: "46.667%", top: "7.222%", width: "22.667%" },
  { src: estrelasB, className: `${styles.estrelas} ${styles.late}`, left: "68%", top: "4.444%", width: "26%" },
  { src: estrelasC, className: `${styles.estrelas} ${styles.later}`, left: "56.667%", top: "15.556%", width: "38%" },
  { src: nuvem, className: styles.nuvem, left: "63.333%", top: "28.611%", width: "28.333%" },
];

const CAJUS: Piece[] = [
  { src: caju1, className: styles.caju, left: "18.41%", top: "58.638%", width: "5.1%" },
  { src: caju2, className: `${styles.caju} ${styles.late}`, left: "23.917%", top: "59.379%", width: "5.7%" },
  { src: caju3, className: `${styles.caju} ${styles.later}`, left: "29.653%", top: "58.586%", width: "4.8%" },
];

function PrintPiece({ piece }: { piece: Piece }) {
  return (
    <Image
      className={`${styles.piece} ${piece.className}`}
      src={piece.src}
      alt=""
      style={{ left: piece.left, top: piece.top, width: piece.width }}
    />
  );
}

/** Pregador de roupa segurando a gravura no barbante. */
function Clothespin({ className }: { className: string }) {
  return (
    <svg className={`${styles.pin} ${className}`} aria-hidden="true" viewBox="0 0 20 46">
      <rect x="3" y="1" width="14" height="44" rx="3" fill="#C98A4B" stroke="#1A120C" strokeWidth="2" />
      <path d="M10 3 L10 43" stroke="#1A120C" strokeWidth="1.6" />
      <rect x="1.5" y="17" width="17" height="7" rx="2" fill="#8A8A8A" stroke="#1A120C" strokeWidth="1.6" />
    </svg>
  );
}

/** Xilogravura animada do Horto, pendurada no barbante como cordel. */
export function HortoPrint({ className = "" }: { className?: string }) {
  return (
    <figure className={`${styles.figure} ${className}`}>
      <div className={styles.printWrap}>
        <svg
          className={styles.string}
          aria-hidden="true"
          viewBox="0 0 100 30"
          preserveAspectRatio="none"
        >
          <path
            d="M0 4 Q50 22 100 4"
            fill="none"
            stroke="#3A2A1C"
            strokeWidth="3"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        <div className={styles.print}>
          <Image
            className={styles.printImage}
            src={horto}
            alt="Xilogravura animada do Horto, em Juazeiro do Norte: a estátua do Padre Cícero no alto do morro, um cajueiro com cajus vermelhos e amarelos balançando, mandacarus, sol girando, lua, estrelas piscando, nuvem e asas-brancas voando no céu do sertão"
          />
          {SKY.map((piece) => (
            <PrintPiece key={piece.left + piece.top} piece={piece} />
          ))}
          <div className={styles.sky} aria-hidden="true">
            <div className={styles.flight} style={{ top: "40%" }}>
              <Image className={styles.bird} src={asaBranca} alt="" style={{ width: "8%" }} />
            </div>
            <div className={`${styles.flight} ${styles.second}`} style={{ top: "50%" }}>
              <Image className={styles.bird} src={asaBranca} alt="" style={{ width: "6%" }} />
            </div>
          </div>
          {CAJUS.map((piece) => (
            <PrintPiece key={piece.left} piece={piece} />
          ))}
          <Clothespin className={styles.pinLeft} />
          <Clothespin className={styles.pinRight} />
          <div className={styles.seal}>
            <span className={styles.sealSmall}>Feito com</span>
            <span className={styles.sealBig}>Caju</span>
            <span className={`${styles.sealSmall} ${styles.sealTight}`}>do Nordeste</span>
          </div>
        </div>

        <Image className={styles.can} src={cajuLata} alt="Lata de São Geraldo Caju, 350 ml" sizes="140px" />
      </div>
      <figcaption className={styles.caption}>Horto do Padre Cícero · Juazeiro do Norte, CE</figcaption>
    </figure>
  );
}
