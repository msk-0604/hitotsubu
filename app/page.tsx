import { LoadingScreen } from "@/components/ui/loading-screen";
import { HeroSection } from "@/components/sections/hero";
import { ConceptSection } from "@/components/sections/concept";
import { DishesSection } from "@/components/sections/dishes";
import { ScenesSection } from "@/components/sections/scenes";
import { InteriorSection } from "@/components/sections/interior";
import { NewsPreviewSection } from "@/components/sections/news-preview";
import { AccessPreviewSection } from "@/components/sections/access-preview";

export default function HomePage() {
  return (
    <>
      <LoadingScreen />
      <HeroSection />
      <ConceptSection />
      <DishesSection />
      <ScenesSection />
      <InteriorSection />
      <NewsPreviewSection />
      <AccessPreviewSection />
    </>
  );
}
