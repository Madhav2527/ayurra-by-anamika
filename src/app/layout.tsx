import type { Metadata, Viewport } from "next";
import "./globals.css";
import { CartProvider } from "@/context/cart-context";
import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#1C3326",
};

export const metadata: Metadata = {
  title: "AYURRA by Anamika | 100% Ayurvedic Handcrafted Skincare & Haircare",
  description: "Handmade with love by Anamika. 100% pure Ayurvedic skincare and haircare made with authentic botanicals, cold-pressed oils, and zero chemical preservatives.",
  metadataBase: new URL("https://madhav2527.github.io/ayurra-by-anamika"),
  openGraph: {
    title: "AYURRA by Anamika — Pure Handcrafted Ayurvedic Remedies",
    description: "Time-honored Ayurvedic wisdom handmade with mother's love. Discover cold-processed soaps, winter moisturisers, herbal hair oils, and raw ubtans.",
    url: "https://madhav2527.github.io/ayurra-by-anamika",
    siteName: "AYURRA by Anamika",
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="flex min-h-screen flex-col font-sans bg-[#FAF7F2] text-[#1F2421]">
        <CartProvider>
          <AnnouncementBar />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
