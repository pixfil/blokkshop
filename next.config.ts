export default {
  experimental: {
    ppr: true,
    inlineCss: false,
    useCache: true,
  },
  redirects: async () => [
    { source: '/search', destination: '/catalogue', permanent: true },
    { source: '/search/:path*', destination: '/catalogue/:path*', permanent: true },
  ],
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.shopify.com",
        pathname: "/s/files/**",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};
