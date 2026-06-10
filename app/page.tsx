import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/sections/hero";
import { ChooseMemory } from "@/components/sections/choose-memory";
import { Products } from "@/components/sections/products";
import { HowItWorks } from "@/components/sections/how-it-works";
import { FinalCTA } from "@/components/sections/final-cta";
import { Footer } from "@/components/footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ChooseMemory />
        <Products />
        <HowItWorks />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
