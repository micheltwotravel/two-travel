import type { Metadata } from "next";
import { Playfair_Display, Questrial } from "next/font/google";
import { getGlobal } from "@/lib/payload";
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
  const { siteName } = await getGlobal("header");
  return {
    metadataBase: new URL(process.env.SITE_URL ?? "http://localhost:3001"),
    // Pages set their own title and description from their SEO fields (see [[...slug]]/page.tsx).
    title: siteName ? { default: siteName, template: `%s | ${siteName}` } : undefined,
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
