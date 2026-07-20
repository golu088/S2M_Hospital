import HeroSection from "./HeroSection";
import AboutSection from "@/components/about/AboutSection";
import MissionVisionSection from "@/components/about/MissionVisionSection";
import ServicesSection from "@/components/services/ServicesSection";
import DoctorsSection from "@/components/doctors/DoctorsSection";
import HelpBanner from "@/components/cta/HelpBanner";
import EmpanelledSection from "@/components/empanelment/EmpanelledSection";
import TestimonialsSection from "@/components/testimonials/TestimonialsSection";
import Footer from "@/components/footer/Footer";

export default function HomeSection() {
  return (
    <div className="home-section">
      <HeroSection />
      <AboutSection />
      <MissionVisionSection />
      <ServicesSection />
      <DoctorsSection />
      <HelpBanner />
      <EmpanelledSection />
      <TestimonialsSection />
      <Footer />
    </div>
  );
}
