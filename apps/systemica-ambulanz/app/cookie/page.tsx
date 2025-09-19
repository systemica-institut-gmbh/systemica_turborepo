import CookieContent from "./CookieContent";
import { generateMetadataFactory } from "@rrfo/seo/nextjs";
import { createPageMetadata } from "@/config/seo";

export const generateMetadata = generateMetadataFactory(async () => {
    const title = "Ambulanz - Cookie";
    const description = "Cookieeinstellungen der Systemica Ambulanz GmbH";

    return createPageMetadata(title, description);
}) as any;

const Cookie = () => <CookieContent />;

export default Cookie;
