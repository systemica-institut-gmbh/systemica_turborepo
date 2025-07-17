/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ["@ui-mui"], // Add any shared packages that need transpilation
  // Disable static generation for pages that might use useSearchParams
  trailingSlash: false,
};

export default nextConfig;
