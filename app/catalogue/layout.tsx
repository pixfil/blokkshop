import Footer from "components/layout/footer";
import { ReassuranceBand } from "components/catalogue/reassurance-band";
import { CategoryCards } from "components/catalogue/category-cards";
import { CatalogueSidebar } from "components/catalogue/sidebar";
import { FilterTransitionProvider } from "components/catalogue/filter-transition-context";
import ChildrenWrapper from "./children-wrapper";
import { Suspense } from "react";

export default function CatalogueLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <ReassuranceBand />
      <Suspense fallback={null}>
        <CategoryCards />
      </Suspense>
      <FilterTransitionProvider>
        <div className="mx-auto flex max-w-(--breakpoint-2xl) flex-col gap-8 px-4 pb-4 pt-6 text-black md:flex-row">
          <CatalogueSidebar />
          <div className="order-last min-h-screen w-full md:order-none">
            <Suspense fallback={null}>
              <ChildrenWrapper>{children}</ChildrenWrapper>
            </Suspense>
          </div>
        </div>
      </FilterTransitionProvider>
      <Footer />
    </>
  );
}
