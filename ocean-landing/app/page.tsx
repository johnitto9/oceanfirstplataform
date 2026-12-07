import { Catalog } from '@/components/catalog';
import { Categories } from '@/components/categories';
import { FelfortSpotlight } from '@/components/felfort';
import { Hero } from '@/components/hero';
import { BrandMarquee } from '@/components/marquee';
import { Navbar } from '@/components/navbar';
import { OrderDrawer } from '@/components/order-drawer';
import { Facts, Footer, HowToOrder, SeasonBanner, Visit } from '@/components/sections';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <BrandMarquee />
        <Categories />
        <FelfortSpotlight />
        <Catalog />
        <SeasonBanner />
        <HowToOrder />
        <Facts />
        <div className="pt-24">
          <Visit />
        </div>
      </main>
      <Footer />
      <OrderDrawer />
    </>
  );
}
