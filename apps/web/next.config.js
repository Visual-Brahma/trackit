/** @type {import('next').NextConfig} */
const createNextIntlPlugin = require("next-intl/plugin");

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig = {
  reactStrictMode: true,
  trailingSlash: false,
  transpilePackages: ["@repo/ui"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
    ],
  },
  redirects: async () => {
    return [
      {
        source: "/g",
        destination: "/dashboard/groups",
        permanent: true,
      },
      {
        source: "/mac/save",
        destination: "/save-report",
        permanent: true,
      },
      {
        source: "/accounts/signup",
        destination: "/dashboard",
        permanent: false,
      },
      {
        source: "/mac/dashboard",
        destination: "/dashboard",
        permanent: false,
      },
    ];
  },
};

const config = withNextIntl(nextConfig);

// next-intl 3.26.5 sets this to undefined when trailingSlash is false; Next 14 warns.
delete config.env?._next_intl_trailing_slash;

module.exports = config;
