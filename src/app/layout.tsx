import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const inter = localFont({ src: "./inter-latin.woff2", weight: "100 900", variable: "--font-sans" });

export const metadata: Metadata = {
    title: { default: "Backplane | Cybersecurity and cloud infrastructure", template: "%s | Backplane" },
    description: "Cybersecurity, managed IT and cloud infrastructure from Athens, Greece. Explore services and practical guidance for deploying AI.",
};

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

import { MobileOptimizations } from "@/components/layout/MobileOptimizations";

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className="dark">
            <body className={`${inter.className} ${inter.variable} bg-[#060911] text-white min-h-screen flex flex-col`}>
                <MobileOptimizations />
                <a className="skip" href="#main">Skip to content</a>
                <Navbar />
                <main id="main" className="flex-grow relative">
                    {children}
                </main>
                <Footer />
            </body>
        </html>
    );
}
