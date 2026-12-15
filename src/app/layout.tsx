import type { Metadata, Viewport } from "next";
import { Archivo, Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";
import { CustomCursor } from "@/components/ui/CustomCursor";

// Display face: heavy italic uppercase headings. Only the italic is loaded because every
// display heading on the site is italic. The width axis lets headings run slightly expanded.
const archivo = Archivo({
  subsets: ["latin"],
  style: "italic",
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap"
});

// Body face: everything that is not a display heading.
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

export const metadata: Metadata = {
  title: "Codigo Street & Culture",
  description: "Authentic apparel for the culture.",
  manifest: "/manifest.json"
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${archivo.variable} ${inter.variable} h-full`}>
      <body className="h-full antialiased">
        <CustomCursor />
        <main>{children}</main>
        <Toaster position="bottom-center" />
      </body>
    </html>
  );
}
