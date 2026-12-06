import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "img.hitmarket.in.ua",
        pathname: "/products/**",
      },
    ],
  },
};

export default nextConfig;