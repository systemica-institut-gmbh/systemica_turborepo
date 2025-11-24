/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  async rewrites() {
    return [
      {
        source: "/systemica-components/:path*",
        destination: "/api/systemica-components/:path*",
      },
      {
        source: "/assets/:path*",
        destination: "/api/systemica-components/assets/:path*",
      },
    ];
  },
};

export default nextConfig;

