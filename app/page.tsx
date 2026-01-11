// import Hero from "@/components/sections/Hero";
import Collection from "@/components/sections/Collection";
import BigImage from "@/components/sections/BigImage";
import ProductShowcase from "@/components/sections/HeroSection";
import ProductSection from "@/components/sections/ProductSection";
import CtaSection from "@/components/sections/CtaSection";

export default function Home() {
  return (
    <div className="min-h-screen font-sans bg-black dark:bg-black">
      {/* <Hero /> */}
      <ProductShowcase />
      <Collection />
      <BigImage />
      <ProductSection />
      <CtaSection />
    </div>
  );
}
