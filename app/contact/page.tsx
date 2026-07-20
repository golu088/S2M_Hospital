import Header from "@/components/header/Header";
import ContactSection from "@/components/contact/ContactSection";
import Footer from "@/components/footer/Footer";

export const metadata = {
  title: "Contact Us - Srijan Hospital",
  description:
    "Get in touch with Srijan Hospital on Ayodhya–Gonda Road, Ummedjyot, Gonda. Phone: +919214105051, +919214205051. Email: info@srijanhospital.com.",
};

export default function ContactPage() {
  return (
    <main>
      <Header />
      <ContactSection />
      <Footer />
    </main>
  );
}
