import { MetadataRoute } from "next";
import { seoConfig } from "@/config/seo";
import { teamMembers } from "@/config/team-members";
import { services } from "@/config/services";

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = seoConfig.siteUrl;
    const currentDate = new Date();

    // Static pages
    const staticPages: MetadataRoute.Sitemap = [
        {
            url: baseUrl,
            lastModified: currentDate,
            changeFrequency: "weekly",
            priority: 1,
        },
        {
            url: `${baseUrl}/private-psychotherapie`,
            lastModified: currentDate,
            changeFrequency: "monthly",
            priority: 0.9,
        },
        {
            url: `${baseUrl}/terminvereinbarung`,
            lastModified: currentDate,
            changeFrequency: "monthly",
            priority: 0.8,
        },
        {
            url: `${baseUrl}/kosten`,
            lastModified: currentDate,
            changeFrequency: "monthly",
            priority: 0.7,
        },
        {
            url: `${baseUrl}/haufige-fragen`,
            lastModified: currentDate,
            changeFrequency: "monthly",
            priority: 0.6,
        },
        {
            url: `${baseUrl}/datenschutz`,
            lastModified: currentDate,
            changeFrequency: "yearly",
            priority: 0.3,
        },
        {
            url: `${baseUrl}/impressum`,
            lastModified: currentDate,
            changeFrequency: "yearly",
            priority: 0.3,
        },
    ];

    // Team member pages
    const teamPages: MetadataRoute.Sitemap = teamMembers.map((member) => ({
        url: `${baseUrl}/team/${member.id}`,
        lastModified: currentDate,
        changeFrequency: "monthly" as const,
        priority: 0.7,
    }));

    // Location pages
    const locationPages: MetadataRoute.Sitemap = seoConfig.businessInfo.locations.map((location) => ({
        url: `${baseUrl}/standorte/${location.name.toLowerCase()}`,
        lastModified: currentDate,
        changeFrequency: "monthly" as const,
        priority: 0.8,
    }));

    // Service pages (if you have services config)
    const servicePages: MetadataRoute.Sitemap = Object.keys(services || {}).map((serviceKey) => ({
        url: `${baseUrl}/${serviceKey}`,
        lastModified: currentDate,
        changeFrequency: "monthly" as const,
        priority: 0.6,
    }));

    // Therapy pages
    const therapyPages: MetadataRoute.Sitemap = [
        {
            url: `${baseUrl}/systemische-therapie`,
            lastModified: currentDate,
            changeFrequency: "monthly",
            priority: 0.6,
        },
        {
            url: `${baseUrl}/verhaltenstherapie`,
            lastModified: currentDate,
            changeFrequency: "monthly",
            priority: 0.6,
        },
        {
            url: `${baseUrl}/paartherapie`,
            lastModified: currentDate,
            changeFrequency: "monthly",
            priority: 0.6,
        },
    ];

    return [...staticPages, ...teamPages, ...locationPages, ...servicePages, ...therapyPages];
}
