/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ["@ui-mui"], // Add any shared packages that need transpilation
  // Disable static generation for pages that might use useSearchParams
  trailingSlash: false,
  compiler: {
    // Remove console logs in production
    removeConsole: process.env.NODE_ENV === "production",
  },
};

export default nextConfig;
