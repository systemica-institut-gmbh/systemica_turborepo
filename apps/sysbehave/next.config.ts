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
            {
                source: "/therapie-und-beratungsangebote",
                destination: "/therapyCounseling",
            },
            {
                source: "/einzeltherapie",
                destination: "/individualTherapy",
            },
            {
                source: "/gruppentherapie",
                destination: "/groupTherapy",
            },
            {
                source: "/psychodiagnostik-symptom-screening",
                destination: "/psychodiagnostic",
            },
            {
                source: "/psychologische-beratung",
                destination: "/psychologicalCounseling",
            },
            {
                source: "/paarberatung-und-therapie",
                destination: "/couplesTherapy",
            },
            {
                source: "/familientherapie",
                destination: "/familyTherapy",
            },
            {
                source: "/teamentwicklung",
                destination: "/teamDevelopment",
            },
            {
                source: "/seminare-und-workshops",
                destination: "/seminarsWorkshops",
            },
        ];
    },
};

export default nextConfig;
