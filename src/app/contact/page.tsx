import Header from "@/components/Header";
import ContactForm from "@/components/ContactForm";
import FooterNav from "@/components/FooterNav";
import Footer from "@/components/Footer";

export default function ContactPage() {
  return (
    <main className="flex flex-col min-h-screen">
      <Header />
      <div className="h-[70px]" />
      <ContactForm />
      <FooterNav />
      <Footer />
    </main>
  );
}
