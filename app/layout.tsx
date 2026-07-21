import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";
import "./globals.css";

export const metadata = {
  title: "S2M Hospital",
  description: "Hospital Website",
  icons: {
    icon: "/s2mmicon.png",
    shortcut: "/s2mmicon.png",
    apple: "/s2mmicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}