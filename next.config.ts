import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  agentRules: false,
  turbopack: {
    root: __dirname,
  },
  images: {
    localPatterns: [
      { pathname: "/brand/**", search: "?v=*" },
      { pathname: "/brand/**" },
      { pathname: "/**" },
    ],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "placehold.co",
      },
      {
        protocol: "http",
        hostname: "127.0.0.1",
        port: "8000",
        pathname: "/media/**",
      },
      {
        protocol: "http",
        hostname: "localhost",
        port: "8000",
        pathname: "/media/**",
      },
      {
        protocol: "https",
        hostname: "api.kobecupegypt.shop",
        pathname: "/media/**",
      },
    ],
  },
  async redirects() {
    return [
      { source: "/products/:handle", destination: "/product/:handle", permanent: true },
      { source: "/collections/all", destination: "/shop", permanent: true },
      { source: "/collections/:handle", destination: "/shop?category=:handle", permanent: true },
      { source: "/pages/privacy-policy", destination: "/legal/privacy", permanent: true },
      { source: "/pages/terms-of-service", destination: "/legal/terms", permanent: true },
      { source: "/pages/refund-policy", destination: "/legal/returns", permanent: true },
      { source: "/pages/about-us", destination: "/about", permanent: true },
      { source: "/pages/contact", destination: "/contact", permanent: true },
    ];
  },
};

export default nextConfig;
