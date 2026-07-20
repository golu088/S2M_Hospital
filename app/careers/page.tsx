import Header from "@/components/header/Header";
import CareerSection from "@/components/career/CareerSection";
import Footer from "@/components/footer/Footer";

export const metadata = {
  title: "Careers & Job Openings - Srijan Hospital",
  description:
    "Join Srijan Hospital in Gonda. Open positions for Staff Nurse, Reception Executive, and Lab Technician.",
};

export default function CareersPage() {
  return (
    <main>
      <Header />
      <CareerSection />
      <Footer />
    </main>
  );
}
