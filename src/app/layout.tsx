import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });

const title = "Osmida — Home Services & Industry AI Automation";
const description = "Osmida connects households with verified Home Services and helps businesses grow with 24/7 WhatsApp AI automation, starting with Real Estate AI.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.osmida.com"),
  title: { default: title, template: "%s | Osmida" },
  description,
  keywords: ["Osmida", "Osmida Home Services", "Osmida AI", "home services India", "verified home help", "WhatsApp AI assistant", "Real Estate AI", "lead qualification", "site visit booking", "Clinic AI"],
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "https://www.osmida.com", siteName: "Osmida", title, description, locale: "en_IN" },
  twitter: { card: "summary_large_image", title, description },
  icons: { icon: "/icon.svg", apple: "/logo.png" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#065a55", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={jakarta.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
