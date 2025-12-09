/** @type {import('next').NextConfig} */
const nextConfig = {
    compress: true, // Enable compression

    // Performance optimizations
    poweredByHeader: false,

    // Skip type checking during builds (handled separately in CI)
    typescript: {
        ignoreBuildErrors: true,
    },

    // Compiler optimizations
    compiler: {
        removeConsole: process.env.NODE_ENV === "production" ? { exclude: ["error"] } : false,
    },

    images: {
        formats: ["image/avif", "image/webp"], // Modern formats
        deviceSizes: [640, 750, 828, 1080, 1200],
        domains: ["images.unsplash.com", "picsum.photos"],
    },

    // Cache static assets
    async headers() {
        return [
            {
                source: "/:all*(svg|jpg|jpeg|png|webp|avif|woff|woff2)",
                headers: [
                    {
                        key: "Cache-Control",
                        value: "public, max-age=31536000, immutable",
                    },
                ],
            },
        ];
    },
    async rewrites() {
        return [
            // Beratung rewrites - old URL format maps to new internal format
            {
                source: "/beratung-karlsruhe",
                destination: "/beratung/karlsruhe",
            },
            {
                source: "/beratung-stuttgart",
                destination: "/beratung/stuttgart",
            },
            {
                source: "/beratung-ulm",
                destination: "/beratung/ulm",
            },

            // Psychologe rewrites
            {
                source: "/psychologe-karlsruhe",
                destination: "/psychologe/karlsruhe",
            },
            {
                source: "/psychologe-stuttgart",
                destination: "/psychologe/stuttgart",
            },
            {
                source: "/psychologe-ulm",
                destination: "/psychologe/ulm",
            },

            // Coach rewrites
            {
                source: "/coach-karlsruhe",
                destination: "/coach/karlsruhe",
            },
            {
                source: "/coach-stuttgart",
                destination: "/coach/stuttgart",
            },
            {
                source: "/coach-ulm",
                destination: "/coach/ulm",
            },

            // Psychotherapie rewrites
            {
                source: "/psychotherapie-karlsruhe-privat",
                destination: "/psychotherapie-privat/karlsruhe",
            },
            {
                source: "/psychotherapie-stuttgart-privat",
                destination: "/psychotherapie-privat/stuttgart",
            },
            {
                source: "/psychotherapie-ulm-privat",
                destination: "/psychotherapie-privat/ulm",
            },
        ];
    },
    async redirects() {
        return [
            // Beratung redirects - if someone accesses /beratung/karlsruhe, redirect to hyphenated version
            {
                source: "/beratung/:location",
                destination: "/beratung-:location",
                permanent: true, // 301 redirect
            },

            // Psychologe redirects
            {
                source: "/psychologe/:location",
                destination: "/psychologe-:location",
                permanent: true,
            },

            // Coach redirects
            {
                source: "/coach/:location",
                destination: "/coach-:location",
                permanent: true,
            },

            // Psychotherapie redirects
            {
                source: "/psychotherapie-privat/:location",
                destination: "/psychotherapie-:location-privat",
                permanent: true,
            },
        ];
    },
};

module.exports = nextConfig;
