import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import FormationsSection from "@/components/FormationsSection";
import EventsSection from "@/components/EventsSection";
import ExcellenceSection from "@/components/ExcellenceSection";
import AdmissionsFaqSection from "@/components/AdmissionsFaqSection";
import InternationalStatsSection from "@/components/InternationalStatsSection";
import NewsSection from "@/components/NewsSection";
import WhitePaperSection from "@/components/WhitePaperSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-black">
      <Header />
      <main id="main-content" className="flex-1">
        <HeroSection />
        <FormationsSection />
        <EventsSection />
        <ExcellenceSection />
        <AdmissionsFaqSection />
        <InternationalStatsSection />
        <NewsSection />
        <WhitePaperSection />
      </main>
      <Footer />
    </div>
  );
}
