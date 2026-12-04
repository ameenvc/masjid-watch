import type { NextConfig } from "next";
import path from "path";

const backendUrl = process.env.BACKEND_URL?.replace(/\/$/, "");

const nextConfig: NextConfig = {
  turbopack: {
    root: path.join(__dirname),
  },
  ...(backendUrl
    ? {
        async rewrites() {
          return [
            {
              source: "/backend/:path*",
              destination: `${backendUrl}/:path*`,
            },
          ];
        },
      }
    : {}),
};

export default nextConfig;
