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
        removeConsole: process.env.NODE_ENV === 'production' ? { exclude: ['error'] } : false,
    },

    images: {
        formats: ["image/avif", "image/webp"], // Modern formats
        deviceSizes: [640, 750, 828, 1080, 1200],
        domains: [],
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
};

module.exports = nextConfig;
