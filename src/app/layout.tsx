import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { SITE } from "@/data/site";
import "./globals.css";

/* Fontes variáveis (SIL OFL 1.1) servidas pelo próprio site, sem depender do Google Fonts. */
const rubik = localFont({
  src: "./fonts/rubik-latin-wght.woff2",
  variable: "--font-rubik",
  weight: "300 900",
  display: "swap",
});

const nunitoSans = localFont({
  src: "./fonts/nunito-sans-latin-wght.woff2",
  variable: "--font-nunito-sans",
  weight: "200 1000",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${SITE.name} — ${SITE.tagline}`,
  description: SITE.description,
  openGraph: {
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
    locale: "pt_BR",
    type: "website",
    siteName: SITE.name,
  },
};

export const viewport: Viewport = {
  themeColor: "#1f5d41",
};

/* Sem JavaScript: pula a abertura e mostra todo o conteúdo parado. */
const NO_SCRIPT_CSS = `
[data-sg-loader]{display:none!important}
[data-sg-root]{height:auto!important;overflow:visible!important}
[data-sg-home]{animation:none!important;box-shadow:none!important}
[data-reveal] .sg-rv{opacity:1!important;transform:none!important}
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${rubik.variable} ${nunitoSans.variable}`}>
      <body>
        <noscript>
          <style>{NO_SCRIPT_CSS}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
