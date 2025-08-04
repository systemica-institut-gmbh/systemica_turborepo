/** @type {import('next').NextConfig} */
const nextConfig = {
    transpilePackages: ["@ui-mui"], // Add any shared packages that need transpilation
    // Disable static generation for pages that might use useSearchParams
    trailingSlash: false,
    compiler: {
        // Remove console logs in production
        removeConsole: process.env.NODE_ENV === "production",
    },
    async rewrites() {
        return [
            // Legal pages - German URLs to English folders
            {
                source: "/datenschutz",
                destination: "/privacyPolicy",
            },
            {
                source: "/impressum",
                destination: "/legalNotice",
            },
            {
                source: "/kontakt",
                destination: "/contact",
            },
            {
                source: "/psychoanalyse",
                destination: "/psychoanalysis",
            },
            {
                source: "/systemischetherapie",
                destination: "/systemicTherapy",
            },
            {
                source: "/tiefenpsychologie",
                destination: "/depthPsychology",
            },
            {
                source: "/verhaltenstherapie",
                destination: "/behavioralTherapy",
            },
            {
                source: "/multistep-form",
                destination: "/multistepForm",
            },
            {
                source: "/assessment6",
                destination: "/results",
            },
        ];
    },
};

export default nextConfig;
