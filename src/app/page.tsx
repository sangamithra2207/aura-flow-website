import { NavBar } from "../layouts/NavBar";
import { Hero } from "../components/sections/Hero";
import { Stats } from "../components/sections/Stats";
import { Showcase } from "../components/sections/Showcase";
import { Features } from "../components/sections/Features";
import { Pricing } from "../components/sections/Pricing";
import { Reviews } from "../components/sections/Reviews";
import { FAQ } from "../components/sections/FAQ";
import { CTA } from "../components/sections/CTA";
import { Footer } from "../layouts/Footer";

export default function Home() {
  return (
    <>
      <NavBar />
      <main className="flex-1">
        <Hero />
        <Stats />
        <Showcase />
        <Features />
        <Pricing />
        <Reviews />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
