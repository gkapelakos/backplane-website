import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const inter = localFont({ src: "./inter-latin.woff2", weight: "100 900", variable: "--font-sans" });

export const metadata: Metadata = {
    title: "Backplane | Cybersecurity & Managed Services",
    description: "Trusted Greek cybersecurity business providing managed services, cloud solutions, and infrastructure.",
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
            <body className={`${inter.className} ${inter.variable} bg-[#101117] text-white min-h-screen flex flex-col`}>
                <MobileOptimizations />
                <Navbar />
                <main className="flex-grow relative">
                    {children}
                </main>
                <Footer />
            </body>
        </html>
    );
}
