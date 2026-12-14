import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getPage } from "@/lib/payload";
import { RenderModules } from "@/modules/RenderModules";

// Opts this route into instant navigation validation (next.config uses `manual-warning`).
export const instant = true;

type Params = PageProps<"/[[...slug]]">["params"];

/** `/` → `home`, `/cartagena/villas` → `cartagena/villas`. */
async function resolveSlug(params: Params) {
  const { slug } = await params;
  return slug?.length ? slug.join("/") : "home";
}

export async function generateMetadata({ params }: PageProps<"/[[...slug]]">): Promise<Metadata> {
  const slug = await resolveSlug(params);
  const page = await getPage(slug);
  if (!page) notFound();

  const path = slug === "home" ? "/" : `/${slug}`;
  const title = page.meta?.title || page.title;
  const description = page.meta?.description ?? undefined;
  const image = typeof page.meta?.image === "object" ? page.meta.image?.url : undefined;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, images: image ? [image] : undefined },
  };
}

async function PageModules({ params }: { params: Params }) {
  const page = await getPage(await resolveSlug(params));
  if (!page) notFound();

  return <RenderModules modules={"modules" in page ? page.modules : null} />;
}

// No generateStaticParams: pages render on their first visit and stay cached by tag (lib/payload.ts),
// so the build never needs the database. params is awaited inside Suspense to keep a static shell.
export default function Page({ params }: PageProps<"/[[...slug]]">) {
  return (
    <Suspense>
      <PageModules params={params} />
    </Suspense>
  );
}
