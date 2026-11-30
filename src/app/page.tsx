import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Brands, Contact, Faq, SystemDiagram } from "@/components/Sections";
import { CatalogueIndex, DesignSplit, RangeTiles, TradeBand } from "@/components/V2";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <RangeTiles />
        <SystemDiagram />
        <CatalogueIndex />
        <TradeBand />
        <DesignSplit />
        <Brands />
        <Faq />
        <Contact />
      </main>
    </>
  );
}
