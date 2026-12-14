import type { Metadata } from "next";
import { Playfair_Display, Questrial } from "next/font/google";
import { getGlobal } from "@/lib/cms";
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

export async function generateMetadata(): Promise<Metadata> {
  const { siteName, seo } = await getGlobal();
  return {
    metadataBase: new URL(process.env.SITE_URL ?? "http://localhost:3001"),
    title: { default: seo.title, template: `%s | ${siteName}` },
    description: seo.description,
  };
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${playfair.variable} ${questrial.variable}`}>
      <body>
        <main>{children}</main>
      </body>
    </html>
  );
}
