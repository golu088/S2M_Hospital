import Header from "@/components/header/Header";
import DepartmentsSection from "@/components/departments/DepartmentsSection";
import Footer from "@/components/footer/Footer";

export const metadata = {
  title: "Our Departments - Srijan Hospital",
  description:
    "Explore 18 medical departments at Srijan Hospital: Ophthalmology, ENT, Gastroenterology, Neurology, Cardiology, Oncology, Physiotherapy, Dental, Medicine, Surgery, Orthopaedic, Plastic Surgery, Gynaecology, Urology, Nephrology, Paediatrics, Radiology, and Anesthesiology.",
};

export default function DepartmentsPage() {
  return (
    <main>
      <Header />
      <DepartmentsSection />
      <Footer />
    </main>
  );
}
