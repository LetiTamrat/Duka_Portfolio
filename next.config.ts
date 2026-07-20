import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    // Pin the workspace root: a stray lockfile in the home directory
    // otherwise makes Next mis-infer it.
    root: __dirname,
  },
};

export default nextConfig;
