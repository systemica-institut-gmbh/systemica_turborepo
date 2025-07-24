/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ["@ui-mui"], // Add any shared packages that need transpilation
  // Disable static generation for pages that might use useSearchParams
  trailingSlash: false,
  // ARM64 Docker optimizations
  experimental: {
    esmExternals: false, // Helps with ARM64 compatibility
  },
  // Disable telemetry in Docker builds
  telemetry: false,
  // SWC options for ARM64
  swcMinify: true,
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
