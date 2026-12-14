import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";
import { getDraftPage } from "@/lib/payload";
import { RenderModules } from "@/modules/RenderModules";
import { LivePreview } from "@/app/(site)/preview/[[...slug]]/LivePreview";
import { PreviewBanner } from "@/app/(site)/preview/[[...slug]]/PreviewBanner";
import { previewPath, siteUrl, slugPattern } from "@/payload/preview";

/*
 * Draft preview: `/preview` → latest draft of `home`, `/preview/cartagena/villas` → of `cartagena/villas`.
 * Opened by the admin's Live Preview iframe and "Preview" button. Logged-in editors only; never cached
 * or indexed. The page URLs themselves always show the published version.
 */

type Params = PageProps<"/preview/[[...slug]]">["params"];

async function resolveSlug(params: Params) {
  const { slug } = await params;
  const joined = slug?.length ? slug.join("/") : "home";
  if (!slugPattern.test(joined)) notFound();
  return joined;
}

export async function generateMetadata({ params }: PageProps<"/preview/[[...slug]]">): Promise<Metadata> {
  const { page } = await getDraftPage(await resolveSlug(params));
  return {
    title: page ? page.meta?.title || page.title : undefined,
    robots: { index: false, follow: false },
  };
}

async function PreviewModules({ params }: { params: Params }) {
  const slug = await resolveSlug(params);
  const { user, page } = await getDraftPage(slug);
  // Without a session: log in to the admin, then come back here.
  if (!user) redirect(`/admin/login?redirect=${encodeURIComponent(previewPath(slug))}`);
  if (!page) notFound();

  return (
    <>
      <RenderModules modules={page.modules} />
      <LivePreview serverURL={siteUrl} />
      <PreviewBanner slug={slug} />
    </>
  );
}

export default function PreviewPage({ params }: PageProps<"/preview/[[...slug]]">) {
  return (
    <Suspense>
      <PreviewModules params={params} />
    </Suspense>
  );
}
