import { seoConfig } from "@/config/seo";

/**
 * Generate location-specific meta data
 */
export function generateLocationMeta(locationName: string, serviceName?: string) {
    const location = seoConfig.businessInfo.locations.find(
        (loc) => loc.name.toLowerCase() === locationName.toLowerCase()
    );

    if (!location) {
        return {
            title: seoConfig.defaultTitle,
            description: seoConfig.defaultDescription,
            canonical: seoConfig.siteUrl,
        };
    }

    const service = serviceName ? ` für ${serviceName}` : "";
    const title = `${seoConfig.businessInfo.name} ${location.name}${service}`;
    const description = `${seoConfig.businessInfo.description} in ${location.name}${service}. Kontakt: ${location.telephone}`;
    const canonical = `${seoConfig.siteUrl}/standorte/${locationName.toLowerCase()}${serviceName ? `/${serviceName}` : ""}`;

    return {
        title,
        description,
        canonical,
        openGraph: {
            title,
            description,
            type: "website" as const,
            locale: "de_DE",
        },
    };
}

/**
 * Generate team member meta data
 */
export function generateTeamMemberMeta(member: any) {
    const title = `${member.namen} - ${member.title} in ${member.location}`;
    const description = `${member.namen} ist ${member.title} bei Rotter & Kollegen in ${member.location}. Professionelle Psychotherapie mit langjähriger Erfahrung.`;
    const canonical = `${seoConfig.siteUrl}/team/${member.id}`;

    return {
        title,
        description,
        canonical,
        openGraph: {
            title,
            description,
            type: "website" as const,
            ...(member.imageWebp && {
                images: [
                    {
                        url: `${seoConfig.siteUrl}${member.imageWebp}`,
                        width: 400,
                        height: 400,
                        alt: member.namen,
                    },
                ],
            }),
        },
    };
}

/**
 * Generate breadcrumb structured data
 */
export function generateBreadcrumbSchema(breadcrumbs: Array<{ name: string; url: string }>) {
    return {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: breadcrumbs.map((crumb, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: crumb.name,
            item: crumb.url,
        })),
    };
}

/**
 * Generate local business structured data for a specific location
 */
export function generateLocalBusinessSchema(locationName: string) {
    const location = seoConfig.businessInfo.locations.find(
        (loc) => loc.name.toLowerCase() === locationName.toLowerCase()
    );

    if (!location) return null;

    return {
        "@context": "https://schema.org",
        "@type": "MedicalBusiness",
        "@id": `${seoConfig.siteUrl}/standorte/${locationName.toLowerCase()}#business`,
        name: `${seoConfig.businessInfo.name} ${location.name}`,
        description: seoConfig.businessInfo.description,
        url: `${seoConfig.siteUrl}/standorte/${locationName.toLowerCase()}`,
        telephone: location.telephone,
        email: seoConfig.businessInfo.email,
        address: {
            "@type": "PostalAddress",
            streetAddress: location.streetAddress,
            addressLocality: location.city,
            postalCode: location.postalCode,
            addressRegion: location.region,
            addressCountry: location.country,
        },
        openingHours: ["Mo-Fr 07:00-21:00"],
        priceRange: "€€€",
        paymentAccepted: ["Cash", "Credit Card", "Invoice"],
        currenciesAccepted: "EUR",
        areaServed: {
            "@type": "City",
            name: location.city,
        },
        medicalSpecialty: ["Psychotherapy", "Mental Health Counseling"],
    };
}

/**
 * Clean and validate URL for canonical links
 */
export function cleanCanonicalUrl(url: string): string {
    return url.replace(/\/+$/, "").replace(/\/+/g, "/");
}

/**
 * Generate social media share URLs
 */
export function generateShareUrls(url: string, title: string, description: string) {
    const encodedUrl = encodeURIComponent(url);
    const encodedTitle = encodeURIComponent(title);
    const encodedDescription = encodeURIComponent(description);

    return {
        facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
        twitter: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
        linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
        xing: `https://www.xing.com/app/user?op=share&url=${encodedUrl}&title=${encodedTitle}`,
        email: `mailto:?subject=${encodedTitle}&body=${encodedDescription}%20${encodedUrl}`,
    };
}
