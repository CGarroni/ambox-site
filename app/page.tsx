import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { BeforeAfter } from "@/components/BeforeAfter";
import { Audience } from "@/components/Audience";
import { Services } from "@/components/Services";
import { Architects } from "@/components/Architects";
import { Portfolio } from "@/components/Portfolio";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { WhatsAppFab } from "@/components/WhatsAppFab";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <BeforeAfter />
        <Audience />
        <Services />
        <Architects />
        <Portfolio />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
