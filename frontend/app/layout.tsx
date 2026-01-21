import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "AnukritiREQ - Medical Requirement Intelligence",
    description: "AI-powered requirement generation for medical device digital twins. Part of the Anukriti AI Ecosystem.",
    keywords: "medical devices, requirements engineering, digital twin, ISO compliance, medical AI",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <head>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
            </head>
            <body className={inter.className}>{children}</body>
        </html>
    );
}
