import path from "path";
import { fileURLToPath } from "url";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { redirectsPlugin } from "@payloadcms/plugin-redirects";
import { seoPlugin } from "@payloadcms/plugin-seo";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { buildConfig } from "payload";
import sharp from "sharp";
import { Media } from "@/payload/collections/Media";
import { Pages } from "@/payload/collections/Pages";
import { Users } from "@/payload/collections/Users";
import { Footer } from "@/payload/globals/Footer";
import { Header } from "@/payload/globals/Header";
import { pagePath, siteUrl } from "@/payload/preview";

const dirname = path.dirname(fileURLToPath(import.meta.url));

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: dirname,
    },
  },
  collections: [Pages, Media, Users],
  globals: [Header, Footer],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET ?? "",
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URI,
    },
  }),
  sharp,
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
  plugins: [
    seoPlugin({
      collections: ["pages"],
      uploadsCollection: "media",
      tabbedUI: true,
      // Public URL shown in the search-result preview of the SEO tab.
      generateURL: ({ doc }) => `${siteUrl}${typeof doc?.slug === "string" ? pagePath(doc.slug) : "/"}`,
      fields: ({ defaultFields }) => [
        ...defaultFields,
        {
          name: "noIndex",
          label: "Hide from search engines",
          type: "checkbox",
          defaultValue: false,
          admin: {
            description: "Adds noindex and leaves the page out of the sitemap. For thank-you pages, ad landings, tests.",
          },
        },
        {
          name: "canonical",
          label: "Canonical URL",
          type: "text",
          validate: (value: string | null | undefined) =>
            !value || /^(https?:\/\/|\/(?!\/))/.test(value) || "A full URL (https://…) or a path starting with /.",
          admin: {
            description:
              "Leave empty: the page's own URL is used. Only set it when this content officially lives at another URL.",
          },
        },
      ],
    }),
    // Old WordPress URLs → new pages.
    redirectsPlugin({
      collections: ["pages"],
    }),
  ],
});
