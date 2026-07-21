import DepartmentsSection from "@/components/departments/DepartmentsSection";

export const metadata = {
  title: "Our Departments - S2M Hospital",
  description:
    "Explore 18 medical departments at S2M Hospital: Ophthalmology, ENT, Gastroenterology, Neurology, Cardiology, Oncology, Physiotherapy, Dental, Medicine, Surgery, Orthopaedic, Plastic Surgery, Gynaecology, Urology, Nephrology, Paediatrics, Radiology, and Anesthesiology.",
};

export default function DepartmentsPage() {
  return (
    <main>
      <DepartmentsSection />
    </main>
  );
}
