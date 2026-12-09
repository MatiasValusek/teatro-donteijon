import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import { siteMetadata } from "@/lib/seo/metadata";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

// Serif con carácter teatral para títulos (cartel, programa de mano).
const displayFont = Fraunces({
  variable: "--font-jakarta",
  subsets: ["latin"],
  axes: ["opsz", "SOFT"],
});

export const metadata: Metadata = siteMetadata;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${inter.variable} ${displayFont.variable} bg-background text-foreground antialiased`}
      >
        <div className="relative isolate min-h-screen overflow-x-hidden">
          <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
            <div className="absolute inset-x-0 top-[-18rem] h-[34rem] bg-[radial-gradient(ellipse_at_top,rgba(195,38,45,0.07),transparent_62%)]" />
          </div>
          {children}
        </div>
      </body>
    </html>
  );
}
