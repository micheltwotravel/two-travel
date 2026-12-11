import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlockRenderer } from "@/components/common/BlockRenderer";
import { getPage } from "@/lib/cms";
import { buildMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPage("home");
  return page ? buildMetadata(page.seo, "/") : {};
}

export default async function Home() {
  const page = await getPage("home");
  if (!page) notFound();

  return <BlockRenderer blocks={page.blocks} />;
}
