import { Concept } from "@/components/landing/Concept";
import { Footer } from "@/components/landing/Footer";
import { Hero } from "@/components/landing/Hero";
import { Hours } from "@/components/landing/Hours";
import { IntroProvider } from "@/components/landing/Intro";
import { ReserveCta } from "@/components/landing/ReserveCta";
import { SmoothScroll } from "@/components/landing/SmoothScroll";
import { StickyReserve } from "@/components/landing/StickyReserve";
import { MenuSection } from "@/components/menu/MenuSection";

export default function Home() {
  return (
    <IntroProvider>
      <SmoothScroll />
      <main className="overflow-x-clip">
        <Hero />
        <Concept />
        <div className="bg-grid">
          <MenuSection />
        </div>
        <Hours />
        <ReserveCta />
      </main>
      <Footer />
      <StickyReserve />
    </IntroProvider>
  );
}
