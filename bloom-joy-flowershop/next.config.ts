import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
       {
        protocol: "http",
        hostname: "localhost",
        port: "1337",  // <--- specify the port
        pathname: "/uploads/**", // optional, match all uploads
      },
    ]
  },
};

export default nextConfig;
