import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'standalone',
  async rewrites() {
    return [
      {
        source: '/backend-api/:path*',
        destination: 'http://api-be:8000/api/:path*/',
      },
    ];
  },
};

export default nextConfig;
