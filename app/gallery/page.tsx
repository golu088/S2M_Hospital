import GallerySection from "@/components/gallery/GallerySection";

export const metadata = {
  title: "Photo Gallery - S2M Hospital",
  description:
    "Explore photos of S2M Hospital infrastructure: Reception, Patient Treatment, Private Ward, Ayushman Department, Conference Hall, and Operation Theatre.",
};

export default function GalleryPage() {
  return (
    <main>
      <GallerySection />
    </main>
  );
}
