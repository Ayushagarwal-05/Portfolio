import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  outputFileTracingIncludes: {
    "/Ayush_Agarwal_Resume.pdf": ["./Ayush_Agarwal_Resume.pdf"],
  },
};

export default nextConfig;
