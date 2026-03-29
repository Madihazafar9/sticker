import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

// ✅ Components import karo
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// ✅ Fonts
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// ✅ Metadata (SEO friendly bana diya)
export const metadata: Metadata = {
  title: "StickerShop - Premium Stickers",
  description: "Buy high quality aesthetic stickers online",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-black text-white">

        {/* ✅ NAVBAR */}
        <Navbar />

        {/* ✅ MAIN CONTENT */}
        <main className="flex-1">
          {children}
        </main>

        {/* ✅ FOOTER */}
        <Footer />

      </body>
    </html>
  );
}