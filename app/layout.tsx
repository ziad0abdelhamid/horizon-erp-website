import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ScrollToTop from "./components/ScrollToTop";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Horizon Global Solutions ERP - Modern ERP Solution for Inventory & Sales",
  description: "Enterprise-grade inventory management system with real-time sales tracking, supplier management, and advanced analytics. Perfect for retail, distribution, and operations teams.",
  keywords: "ERP, Inventory Management, Sales POS, Supply Chain, Business Management",
  authors: [{ name: "Horizon Global Solutions ERP" }],
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://horizon-erp-website.vercel.app/",
    siteName: "Horizon Global Solutions ERP",
    title: "Horizon Global Solutions ERP - Modern ERP Solution",
    description: "Enterprise inventory management and sales tracking system",
    images: [
      {
        url: "https://horizon-erp-website.vercel.app/logo.png",
        width: 1200,
        height: 630,
        alt: "Horizon Global Solutions ERP",
      },
    ],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <head>
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="theme-color" content="#7c3aed" />
      </head>
      <body className="min-h-screen flex flex-col bg-white text-gray-900 antialiased">
        {children}
        <ScrollToTop />
      </body>
    </html>
  );
}

