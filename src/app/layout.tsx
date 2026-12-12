import type { Metadata } from "next";
import { Geist } from "next/font/google";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Amahle Asiphile Nzama | Management Services Graduate",
    template: "%s | Amahle Nzama",
  },

  description:
    "Explore the professional portfolio of Amahle Asiphile Nzama, who completed Management Services studies at the University of Johannesburg in 2026. Discover her academic background, practical experience, skills and developing portfolio projects.",

  keywords: [
    "Amahle Asiphile Nzama",
    "Management Services Graduate",
    "University of Johannesburg",
    "Operations Management",
    "Business Analysis",
    "Process Improvement",
    "Quality Assurance",
    "Graduate Portfolio",
  ],

  authors: [
    {
      name: "Amahle Asiphile Nzama",
    },
  ],

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geist.className} antialiased`}>
        <div className="flex min-h-screen flex-col">

          {/* SHARED NAVIGATION */}
          <Navbar />

          {/* PAGE CONTENT */}
          <main id="main-content" className="flex-1">
            {children}
          </main>

          {/* SHARED FOOTER */}
          <Footer />

        </div>
      </body>
    </html>
  );
}