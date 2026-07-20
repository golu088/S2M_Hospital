import Header from "@/components/header/Header";
import GallerySection from "@/components/gallery/GallerySection";
import Footer from "@/components/footer/Footer";

export const metadata = {
  title: "Photo Gallery - Srijan Eye & Mother Care | S2M Hospital",
  description:
    "Explore photos of S2M Hospital infrastructure: Reception, Patient Treatment, Private Ward, Ayushman Department, Conference Hall, and Operation Theatre.",
};

export default function GalleryPage() {
  return (
    <main>
      <Header />
      <GallerySection />
      <Footer />
    </main>
  );
}
