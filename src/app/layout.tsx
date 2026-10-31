import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "RETAR – Rehoboth Edutech and Research",
    template: "%s | RETAR",
  },
  description:
    "RETAR is a non-governmental organisation driving equitable education, technology access, and evidence-based research across underserved communities.",
  icons: {
    icon: { url: "/retar-logo.jpeg", type: "image/jpeg" },
    apple: "/retar-logo.jpeg",
  },
  keywords: ["education", "technology", "research", "NGO", "RETAR", "Rehoboth"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body className="min-h-full flex flex-col antialiased">
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Header />
        <main id="main-content" tabIndex={-1} className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
