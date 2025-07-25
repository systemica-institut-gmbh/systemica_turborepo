/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ["@ui-mui"], // Add any shared packages that need transpilation
  // Disable static generation for pages that might use useSearchParams
  trailingSlash: false,
  compiler: {
    // Remove console logs in production
    removeConsole: process.env.NODE_ENV === "production",
  },
  async rewrites() {
    return [
      {
        source: "/forgot-password",
        destination: "/forgotPassword",
      },
      {
        source: "/account-settings",
        destination: "/accountSettings",
      },
      {
        source: "/reset-password",
        destination: "/resetPassword",
      },
    ];
  },
};

export default nextConfig;
