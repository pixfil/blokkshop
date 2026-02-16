import Footer from "components/layout/footer";
import { HeroSlider } from "components/home/hero-slider";
import { CategoriesGrid } from "components/home/categories-grid";
import { FeaturedProducts } from "components/home/featured-products";
import { MarqueeTicker } from "components/home/marquee-ticker";
import { StorySection } from "components/home/story-section";
import { FullwidthBanner } from "components/home/fullwidth-banner";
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
      <Suspense>
        <CategoriesGrid />
      </Suspense>
      <MarqueeTicker />
      <Suspense>
        <FeaturedProducts />
      </Suspense>
      <StorySection />
      <FullwidthBanner />
      <Footer />
    </>
  );
}
