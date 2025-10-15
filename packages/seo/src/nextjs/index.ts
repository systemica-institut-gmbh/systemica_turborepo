export {
    createMetadata,
    generateMetadataFactory,
    createStaticMetadata,
    createSEO,
    JsonLd,
    createOGImageMetadata,
    createLayoutMetadata,
    createArticleMetadata,
    createProductMetadata,
    generateJsonLdScript,
    serializeJsonLd,
} from "./app-router";

export type { SEOResult } from "./app-router";

// OG Image generation
export { createOGRoute } from "./og-route";

// Middleware
export {
    createSEOMiddleware,
    createGonePathsMiddleware,
    createRedirectMiddleware,
    createTrailingSlashMiddleware,
    createLegacyCleanupMiddleware,
    createBotHandlingMiddleware,
    seoMiddlewareConfig,
} from "./middleware";
