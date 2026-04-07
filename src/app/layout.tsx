import type { Metadata } from "next";
import { Noto_Serif, Manrope } from "next/font/google";
import "./globals.css";

const notoSerif = Noto_Serif({ 
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-noto-serif",
  display: 'swap',
});

const manrope = Manrope({ 
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-manrope",
  display: 'swap',
});

export const metadata: Metadata = {
  title: "The Editorial Harvest | Premium Organic Fruit",
  description: "Nature's finest work, delivered to your table. Curated collection of heirloom fruits grown with regenerative integrity.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${notoSerif.variable} ${manrope.variable}`}>
        {children}
      </body>
    </html>
  );
}
