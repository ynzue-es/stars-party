import type { Metadata } from "next";
import { Urbanist } from "next/font/google";

import "./globals.css";
import { SITE_URL } from "@/lib/site";

const urbanist = Urbanist({ subsets: ["latin"], variable: "--font-urbanist", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Stars Party : organise ta soirée ou ton repas, et trouve avec qui sortir", template: "%s · Stars Party" },
  description:
    "L’app pour organiser une soirée ou un repas entre amis : qui vient, qui ramène quoi, cadeau commun. Et pour trouver avec qui sortir ce soir.",
  openGraph: { siteName: "Stars Party", locale: "fr_FR", type: "website", images: ["/partage.png"] },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${urbanist.variable} antialiased`}>
      <body className="flex min-h-svh flex-col">{children}</body>
    </html>
  );
}
