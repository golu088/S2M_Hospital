import Header from "@/components/header/Header";
import BlogSection from "@/components/blog/BlogSection";
import Footer from "@/components/footer/Footer";

export const metadata = {
  title: "Health Blogs & Medical Articles - Srijan Hospital",
  description:
    "Read health blogs and medical articles from Srijan Hospital & Srijan Eye & Mother Care on eye health, dry eye, glaucoma, gynaecology, maternity, and pelvic care.",
};

export default function BlogPage() {
  return (
    <main>
      <Header />
      <BlogSection />
      <Footer />
    </main>
  );
}
