import Header from "@/components/header/Header";
import HomeSection from "@/components/home/HomeSection";

export default function Home() {
  return (
    <main style={{ minHeight: "100vh", backgroundColor: "#ffffff" }}>
      <Header />
      <HomeSection />
    </main>
  );
}