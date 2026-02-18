import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const inter = Inter({ subsets: ["latin", "cyrillic"] });

export const metadata: Metadata = {
  title: "DiscoveryKG — Discover Kyrgyzstan",
  description:
    "Explore breathtaking mountains, pristine lakes, and ancient Silk Road heritage of Kyrgyzstan. Book tours with verified agencies.",
  openGraph: {
    title: "DiscoveryKG — Discover Kyrgyzstan",
    description: "Explore the beauty of Kyrgyzstan through immersive video experiences",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
