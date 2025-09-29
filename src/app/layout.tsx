import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-inter",
});

export const metadata: Metadata = {
    title: "VietFarmTrace - IoT + AI Giám Sát Canh Tác Nông Nghiệp Thông Minh",
    description: "Hệ thống giám sát và quản lý nông nghiệp thông minh với công nghệ IoT và AI",
    keywords: ["IoT", "AI", "Smart Farming", "Agriculture", "Vietnam", "Blockchain"],
    authors: [{ name: "VietFarmTrace Team" }],
};

export const viewport = {
    width: 'device-width',
    initialScale: 1,
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="vi" suppressHydrationWarning>
            <body className={`${inter.variable} font-sans antialiased grid-bg min-h-screen`}>
                {children}
                <Toaster />
            </body>
        </html>
    );
}
