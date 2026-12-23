import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  turbopack: {
    root: __dirname,
  },
  // Tracked short links for social posts. Temporary (307) so the UTM params can change.
  // /go/tiktok          -> bio link
  // /go/tiktok/:post    -> per-post link, e.g. /go/tiktok/homeserver-01
  async redirects() {
    return [
      // Philosophy was merged into the architecture page.
      { source: "/philosophy", destination: "/architecture#principles", permanent: true },
      {
        source: "/go/tiktok",
        destination: "/?utm_source=tiktok&utm_medium=social&utm_campaign=bio",
        permanent: false,
      },
      {
        source: "/go/tiktok/:post",
        destination: "/?utm_source=tiktok&utm_medium=social&utm_campaign=:post",
        permanent: false,
      },
    ];
  },
};

const withMDX = createMDX({
  extension: /\.(md|mdx)$/,
});

export default withMDX(nextConfig);
