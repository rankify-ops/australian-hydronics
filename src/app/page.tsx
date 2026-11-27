import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Audiences, Brands, Catalogue, Contact, DesignService, Faq, SystemDiagram } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <SystemDiagram />
        <Catalogue />
        <Audiences />
        <DesignService />
        <Brands />
        <Faq />
        <Contact />
      </main>
    </>
  );
}
