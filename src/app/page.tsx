import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import StatsSection from "@/components/StatsSection";
import OurScope from "@/components/OurScope";
import AboutUs from "@/components/AboutUs";
import OurProducts from "@/components/OurProducts";
import WhyUs from "@/components/WhyUs";
import FeaturedProduct from "@/components/FeaturedProduct";
import OurProjects from "@/components/OurProjects";
import Testimonials from "@/components/Testimonials";
import OurClients from "@/components/OurClients";
import FooterNav from "@/components/FooterNav";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">
      <Header />
      {/* Top spacer for fixed header */}
      <div className="h-[70px]" />
      <HeroSection />
      <StatsSection />
      <OurScope />
      <AboutUs />
      <OurProducts />
      <WhyUs />
      <FeaturedProduct />
      <OurProjects />
      <Testimonials />
      <OurClients />
      <FooterNav />
      <Footer />
    </main>
  );
}
