import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Два кореневі layout (сайт і адмінка), тому спільну 404 задає app/global-not-found.tsx.
  experimental: { globalNotFound: true },
  // Next.js не віддає index.html з тек у public, тому /storybook/ ведемо на сам файл.
  redirects: async () => [
    { source: "/storybook", destination: "/storybook/index.html", permanent: false },
  ],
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
