import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["@1password/sdk"],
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
