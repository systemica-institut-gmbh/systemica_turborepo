import React from "react";

export default function InfoCard({
    date,
    title,
    subtitle,
    description,
    location,
    author,
    cta,
}: {
    date?: string;
    title: string;
    subtitle?: string;
    description?: string;
    location?: string;
    author?: string;
    cta?: string;
}) {
    return (
        <div className={"mb-10"}>
            {date && (
                <div className={"bg-background mb-2 inline-block rounded-full px-4 py-1 text-sm font-semibold"}>
                    🗓 {date}
                </div>
            )}
            <h2 className={"text-xl font-bold leading-normal text-gray-900 md:text-2xl md:leading-loose"}>{title}</h2>
            {subtitle && <p className={"mt-2 text-sm text-gray-700 md:text-base"}>{subtitle}</p>}
            {description && <p className={"mt-2 text-sm text-gray-600 md:text-base"}>{description}</p>}
            {(location || author) && (
                <div className={"mt-3 flex items-center space-x-6 text-sm text-gray-600"}>
                    {location && <div className={"flex items-center gap-1"}>📍 {location}</div>}
                    {author && <div className={"flex items-center gap-1"}>👤 {author}</div>}
                </div>
            )}
            {cta && (
                <button className={"mt-3 flex items-center text-sm font-bold text-black hover:underline"}>
                    {cta} <span className={"ml-1"}>→</span>
                </button>
            )}
        </div>
    );
}
