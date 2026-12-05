import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export', // স্ট্যাটিক HTML এক্সপোর্টের জন্য এটি অবশ্যই লাগবে
  images: {
    unoptimized: true, // স্ট্যাটিক এক্সপোর্টে এক্সটার্নাল ইমেজের এরর এড়াতে এটি জরুরি
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
};

export default nextConfig;
