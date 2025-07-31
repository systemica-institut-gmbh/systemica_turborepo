import Head from "next/head";
import React from "react";

const PageMeta = ({ pagePath, content, title = "Psyomat - Psyomat" }) => {
    const baseUrl = process.env.SITE_BASE_URL || "http://localhost:3000";
    return (
        <Head>
            <title>{title}</title>
            <meta name="description" content={content} />
            <link rel="canonical" href={baseUrl + pagePath} key="canonical" />

            <meta property="og:title" content={title} />
            <meta property="og:description" content={content} />
            <meta property="og:type" content="website" />
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={title} />
            <meta name="twitter:description" content={content} />
        </Head>
    );
};

export default PageMeta;
