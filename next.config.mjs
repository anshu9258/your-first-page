/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "yourfirstpage.in",
      },
    ],
  },
  // Preserve SEO equity from the old WordPress site by 301-redirecting
  // legacy indexed URLs to their new equivalents.
  async redirects() {
    return [
      {
        source: "/website-developer-in-gorakhpur",
        destination: "/services/website-development",
        permanent: true,
      },
      {
        source: "/seo-services-in-gorakhpur",
        destination: "/services/seo",
        permanent: true,
      },
      {
        source: "/social-media-ads-in-gorakhpur",
        destination: "/services/social-media-marketing",
        permanent: true,
      },
      {
        source: "/gmb-expert-in-gorakhpur",
        destination: "/services/google-business-profile",
        permanent: true,
      },
      {
        source: "/service",
        destination: "/services",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
