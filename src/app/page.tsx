import { Header } from "@/components/Header";
import { BrandMarquee, Hero } from "@/components/sections/Hero";
import { Ranges } from "@/components/sections/Ranges";
import { Audiences, DesignService, WhyUs } from "@/components/sections/Middle";
import { ContactFooter, Faq } from "@/components/sections/Closing";

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <BrandMarquee />
      <Ranges />
      <Audiences />
      <DesignService />
      <WhyUs />
      <Faq />
      <ContactFooter />
    </>
  );
}
