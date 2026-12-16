import Career from "@/components/home/career";
import Hero from "@/components/home/hero";
import Work from "@/components/home/work";
import Writing from "@/components/home/writing";
import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import SeasonalBanner from "@/components/seasonalBanner";

export default function Home() {
  return (
    <>
      <Navbar />
      <SeasonalBanner />
      <main id="top">
        <Hero />
        <Writing />
        <Work />
        <Career />
      </main>
      <Footer />
    </>
  );
}
