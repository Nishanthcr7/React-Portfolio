import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import ReactLenis from "lenis/react";
import Navbar from "@/components/layout/Navbar";
import CustomCursor from "@/components/layout/CustomCursor";
import ScrollProgressRail from "@/components/layout/ScrollProgressRail";
import Footer from "@/components/layout/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });

export const metadata: Metadata = {
  title: "Nishanth R — Full Stack Developer",
  description:
    "Nishanth R — Full Stack Developer. React, Next.js, TypeScript, Node.js, Express, PostgreSQL, MongoDB, Redis.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${manrope.variable} antialiased`}>
        <ReactLenis root>
          <CustomCursor />
          <Navbar />
          <ScrollProgressRail />
          {children}
          <Footer />
        </ReactLenis>
      </body>
    </html>
  );
}
