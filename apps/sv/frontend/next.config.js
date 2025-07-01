/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ["@ui-mui"], // Add any shared packages that need transpilation
  output: "standalone",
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
    ];
  },
};

export default nextConfig;
