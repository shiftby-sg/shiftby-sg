import aliases from "./lib/insight-slugs.json" with { type: "json" };

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: "/where-shiftby-helps", destination: "/capabilities", permanent: true },
      { source: "/explorations", destination: "/insights", permanent: true },
      { source: "/perspective", destination: "/doctrine", permanent: true },
      { source: "/ai-in-practice", destination: "/how-shiftby-uses-openai", permanent: true },
      { source: "/resources", destination: "/insights", permanent: true },
      ...Object.entries(aliases).map(([oldSlug, newSlug]) => ({
        source: `/resources/${oldSlug}`,
        destination: `/insights/${newSlug}`,
        permanent: true
      }))
    ];
  }
};
export default nextConfig;
