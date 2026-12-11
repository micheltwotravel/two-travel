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
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
