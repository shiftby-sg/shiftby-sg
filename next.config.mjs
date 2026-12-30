import { PHASE_DEVELOPMENT_SERVER } from "next/constants.js";

export default function nextConfig(phase) {
  return {
    distDir: phase === PHASE_DEVELOPMENT_SERVER ? ".next-dev" : ".next",
    reactStrictMode: true,
    async headers() {
      // Let the browser discover the hero before parsing the font preloads.
      // Use the same URL and request mode as the corresponding Next Image.
      return [
        ["/governance", "/governance/people-wheel.svg"],
        ["/capabilities/organizational-memory", "/organizational-memory/organizational-memory-master.svg"]
      ].map(([source, image]) => ({
        source,
        missing: [{ type: "header", key: "rsc" }],
        headers: [{ key: "Link", value: `<${image}>; rel=preload; as=image; fetchpriority=high` }]
      }));
    }
  };
}
