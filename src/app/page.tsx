import { Flavors } from "@/components/home/Flavors";
import { Hero } from "@/components/home/Hero";
import { History } from "@/components/home/History";
import { HomeShell } from "@/components/home/HomeShell";
import { IntroLoader } from "@/components/home/IntroLoader";
import { Marquee } from "@/components/home/Marquee";
import { PourSection } from "@/components/home/PourSection";
import { SiteFooter } from "@/components/home/SiteFooter";
import { SiteHeader } from "@/components/home/SiteHeader";
import { WhereToFind } from "@/components/home/WhereToFind";

export default function HomePage() {
  return (
    <HomeShell loader={<IntroLoader />}>
      <SiteHeader />
      <main>
        <Hero />
        <PourSection />
        <Marquee />
        <Flavors />
        <History />
        <WhereToFind />
      </main>
      <SiteFooter />
    </HomeShell>
  );
}
