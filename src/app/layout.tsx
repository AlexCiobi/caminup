import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, DM_Sans, Geist_Mono } from "next/font/google";
import "./globals.css";
import Shell from "@/components/Shell";

const heading = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin", "latin-ext"], weight: ["400", "500", "600", "700", "800"] });
const mono = Geist_Mono({ variable: "--font-mono", subsets: ["latin", "latin-ext"], weight: ["400", "500"] });
const body = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin", "latin-ext"], weight: ["300", "400", "500", "600", "700"] });

export const metadata: Metadata = {
  title: { default: "CăminUP · Absolvenții de ieri. Căminul studenților de mâine.", template: "%s · CăminUP" },
  description: "Absolvenții și companiile alături de noul cămin al POLITEHNICII București. Campania Fundației HIPOLITECH „Un loc în cămin poate schimba un destin!”.",
  manifest: "/manifest.json",
  icons: { icon: "/brand/icon-64.png", apple: "/brand/icon-180.png" },
};
export const viewport: Viewport = { themeColor: "#F3ECE1", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ro" className={`${heading.variable} ${body.variable} ${mono.variable}`}>
      <body className="font-[family-name:var(--font-dm-sans)] antialiased"><Shell>{children}</Shell></body>
    </html>
  );
}
