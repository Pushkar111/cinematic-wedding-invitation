import type { NextConfig } from "next";
const config: NextConfig = {
  devIndicators: false,
  poweredByHeader: false,
  async headers() {
    return ["/flight/:path*", "/artwork/:path*", "/fonts/:path*", "/audio/:path*"].map(
      (source) => ({
        source,
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
        ],
      }),
    );
  },
};
export default config;
