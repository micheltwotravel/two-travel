import { withPayload } from "@payloadcms/next/withPayload";
import type { NextConfig } from "next";

const backendUrl = process.env.BACKEND_API_URL;

const nextConfig: NextConfig = {
  images: {
    // Catalog photos uploaded to the backend are served from /v1/media/:id. The CMS media domain goes here too.
    remotePatterns: backendUrl ? [new URL(`${backendUrl}/v1/media/**`)] : [],
    // Lets the local backend (localhost) serve images in development only.
    dangerouslyAllowLocalIP: process.env.NODE_ENV === "development",
  },
  experimental: {
    agentFeedback: true,
    // Dev-only instant navigation validation runs only on segments that export `instant`,
    // so Payload's admin (generated files we can't change) doesn't flood the overlay.
    instantInsights: {
      validationLevel: "manual-warning",
    },
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        // Only our own CSS: Payload's admin stylesheet (node_modules) must not go through Tailwind.
        condition: { not: "foreign" },
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default withPayload(nextConfig);
