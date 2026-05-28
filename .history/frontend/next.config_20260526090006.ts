import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  async rewrites() {
    return [
      {
        source: "/backend-api/:path*",
        destination: "http://192.168.29.135:8000/:path*",
      },
    ];
  },
};

export default nextConfig;
