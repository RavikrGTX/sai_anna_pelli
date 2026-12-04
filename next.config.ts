import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  async rewrites() {
    return {
      // Sai & Ramya's invitation was first shared as sairamyamwedding.vercel.app. Links to that
      // host keep opening their invitation (not the business landing page) if it serves this app.
      beforeFiles: [
        {
          source: "/",
          has: [{ type: "host", value: "sairamyamwedding.vercel.app" }],
          destination: "/sairamyam",
        },
      ],
    };
  },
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
