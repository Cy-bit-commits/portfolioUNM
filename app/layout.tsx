import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const sansFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

const monoFont = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Cyrus Dale C. Bahinting — Life & Work",
  description:
    "A personal portfolio and life journal by Cyrus Dale C. Bahinting, student and aspiring web developer at the University of Northwestern Mindanao.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sansFont.variable} ${monoFont.variable} scroll-smooth scroll-pt-[88px] max-[560px]:scroll-pt-[100px]`}>
      <body className="min-h-screen bg-[#faf9f6] font-[var(--font-sans)] text-stone-900 antialiased selection:bg-stone-900 selection:text-[#faf9f6]">
        {children}
      </body>
    </html>
  );
}