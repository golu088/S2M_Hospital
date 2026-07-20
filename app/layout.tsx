import "./globals.css";

export const metadata = {
  title: "Srijan Hospital",
  description: "Hospital Website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}