import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    // Copperdeep's web build is offline until the web portal decision (March 2027).
    // Temporary, so old links to /copperdeep/play land on the project page meanwhile.
    return [
      { source: "/copperdeep/play", destination: "/copperdeep", permanent: false },
      { source: "/copperdeep/play/:path*", destination: "/copperdeep", permanent: false },
    ];
  },
};

export default nextConfig;
