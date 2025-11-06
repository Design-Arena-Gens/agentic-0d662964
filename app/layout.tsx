import type { Metadata } from "next";
import { Cinzel, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter"
});

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-cinzel"
});

export const metadata: Metadata = {
  title: "Surreal Reverie",
  description:
    "A dreamlike passage through impossible landscapes where gravity sings and colors bloom in whispers."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${cinzel.variable}`}>
      <body className="font-body antialiased bg-midnight text-neonMist">
        {children}
      </body>
    </html>
  );
}
