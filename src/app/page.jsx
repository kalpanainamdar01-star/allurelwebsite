import Hero from "@/components/sections/Hero";
import OfferStrip from "@/components/sections/OfferStrip";
import Collections from "@/components/sections/Collections";
import Lookbook from "@/components/sections/Lookbook";
import ParallaxBanner from "@/components/sections/ParallaxBanner";
import FAQ from "@/components/sections/FAQ";
import Visit from "@/components/sections/Visit";

export default function Home() {
  return (
    <main>
      <Hero />
      <OfferStrip />
      <Collections preview />
      <ParallaxBanner />
      <Lookbook preview />
      <FAQ />
      <Visit showEnquiry showMap={false} />
    </main>
  );
}
