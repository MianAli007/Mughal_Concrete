import Header from "@/components/Header";
import ProductsHero from "@/components/products/ProductsHero";
import ProductsGrid from "@/components/products/ProductsGrid";
import FooterNav from "@/components/FooterNav";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Our Products - Mughal Concrete | Block Making Machines",
  description: "Explore KM Mughal's full range of concrete block making machines, pallets, moulds, ready mix plants, cement silos, and mixers.",
};

export default function ProductsPage() {
  return (
    <main className="flex flex-col min-h-screen">
      <Header />
      <div className="h-[70px]" />
      <ProductsHero />
      <ProductsGrid />
      <FooterNav />
      <Footer />
    </main>
  );
}
