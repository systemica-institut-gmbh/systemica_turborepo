/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        domains: ["images.unsplash.com", "picsum.photos", "www.bratschi.ch"],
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
};

module.exports = nextConfig;
