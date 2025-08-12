import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    async rewrites() {
        return [
            {
                source: "/uber-mich",
                destination: "/about",
            },
            {
                source: "/psychotherapie",
                destination: "/psychotherapy",
            },
        ];
    },
};

export default nextConfig;
