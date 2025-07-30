import path from "path";

/** @type {import('next').NextConfig} */
const nextConfig = {
    async rewrites() {
        return [
            {
                source: "/node_modules/systemica-components/:path*",
                destination: "/api/systemica-components/:path*",
            },
            {
                source: "/systemica-components/:path*",
                destination: "/api/systemica-components/:path*",
            },
            {
                source: "/assets/icons/:path*",
                destination: "/api/systemica-components/assets/icons/:path*",
            },
        ];
    },
};

export default nextConfig;
