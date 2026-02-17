import Footer from "components/layout/footer";
import { HeroSlider } from "components/home/hero-slider";
import { CategoriesGrid } from "components/home/categories-grid";
import { FeaturedProducts } from "components/home/featured-products";
import { MarqueeTicker } from "components/home/marquee-ticker";
import { PressSection } from "components/home/press-section";
import { StorySection } from "components/home/story-section";
import { FullwidthBanner } from "components/home/fullwidth-banner";
import { AnimateOnScroll } from "components/ui/animate-on-scroll";
import { Suspense } from "react";

export const metadata = {
  description:
    "Matériel de rigging professionnel pour le spectacle et l'événementiel. Élingues, manilles, moteurs de levage et accessoires certifiés.",
  openGraph: {
    type: "website",
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <AnimateOnScroll animation="fade-up">
        <Suspense>
          <CategoriesGrid />
        </Suspense>
      </AnimateOnScroll>
      <MarqueeTicker />
      <AnimateOnScroll animation="fade-up" delay={100}>
        <Suspense>
          <FeaturedProducts />
        </Suspense>
      </AnimateOnScroll>
      <AnimateOnScroll animation="fade-in">
        <StorySection />
      </AnimateOnScroll>
      <AnimateOnScroll animation="fade-up" delay={200}>
        <FullwidthBanner />
      </AnimateOnScroll>
      <AnimateOnScroll animation="fade-in" delay={100}>
        <PressSection />
      </AnimateOnScroll>
      <Footer />
    </>
  );
}
