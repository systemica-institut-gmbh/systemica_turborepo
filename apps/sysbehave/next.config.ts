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
            {
                source: "/kosten",
                destination: "/cost",
            },
            {
                source: "/kontakt-und-impressum",
                destination: "/contactImprint",
            },
        ];
    },
};

export default nextConfig;
