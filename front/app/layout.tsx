import type { Metadata } from "next";
import { Playfair_Display, Questrial } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const questrial = Questrial({
  variable: "--font-questrial",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Two Travel Concierge",
  description: "Luxury travel concierge: villas, boats, experiences and weddings.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${playfair.variable} ${questrial.variable}`}>
      <body>
        <main>{children}</main>
      </body>
    </html>
  );
}
