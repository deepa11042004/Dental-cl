import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Backend-uploaded images (doctors/treatments/gallery/...) are rendered with a
    // plain <img> tag, not next/image — the optimizer refuses to proxy origins that
    // resolve to a private/loopback IP (our local backend), even when allowlisted here.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
