import type { NextConfig } from "next";

const markdownAlternates: { source: string; md: string }[] = [
  { source: "/", md: "/index.md" },
  { source: "/how-i-build", md: "/how-i-build.md" },
  { source: "/en", md: "/index.md" },
  { source: "/en/how-i-build", md: "/how-i-build.md" },
  { source: "/ar", md: "/index.md" },
  { source: "/ar/how-i-build", md: "/how-i-build.md" },
];

const nextConfig: NextConfig = {
  async headers() {
    return markdownAlternates.map(({ source, md }) => ({
      source,
      headers: [
        {
          key: "Link",
          value: `<https://gitcoder.me${md}>; rel="alternate"; type="text/markdown"`,
        },
      ],
    }));
  },
};

export default nextConfig;
