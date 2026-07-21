import HeroSectionSegment from "./hero_section_segment";
import AboutSection from "@/components/about/AboutSection";
import MissionVisionSegment from "@/components/about/mission_vision_segment";
import ServicesSection from "@/components/services/ServicesSection";
import DoctorsSection from "@/components/doctors/DoctorsSection";
import HelpBannerSegment from "@/components/cta/help_banner_segment";
import EmpanelledSection from "@/components/empanelment/EmpanelledSection";
import TestimonialsSection from "@/components/testimonials/TestimonialsSection";

export default function HomeSection() {
  return (
    <div className="home-section">
      <HeroSectionSegment />
      <AboutSection />
      <MissionVisionSegment />
      <ServicesSection />
      <DoctorsSection />
      <HelpBannerSegment />
      <EmpanelledSection />
      <TestimonialsSection />
    </div>
  );
}
