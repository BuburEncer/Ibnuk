import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  // Default is 1 MB. Vercel rejects request bodies over 4.5 MB before this applies; app code caps video at 4 MB.
  experimental: {
    serverActions: {
      bodySizeLimit: "4.5mb",
    },
  },
};

export default nextConfig;
