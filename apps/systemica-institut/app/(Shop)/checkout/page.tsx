
import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";

const seoData = createSEO({
    title: "Curriculum Checkout - Systemica Institut",
    description:
        "Checkout für Systemica Institut Curricula und Ausbildungsmaterialien. Sichere Abwicklung Ihrer Bestellung für systemische Therapie Ausbildungsunterlagen.",
    canonical: `${seoConfig.siteUrl}/checkout`,
    openGraph: {
        title: "Curriculum Checkout - Systemica Institut",
        description: "Sicherer Checkout für Systemica Institut Ausbildungsmaterialien und Curricula.",
        type: "website",
        url: `${seoConfig.siteUrl}/checkout`,
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "CheckoutPage",
            "@id": `${seoConfig.siteUrl}/checkout#page`,
            name: "Systemica Institut Curriculum Checkout",
            description: "Checkout-Seite für Systemica Institut Ausbildungsmaterialien",
            provider: {
                "@type": "EducationalOrganization",
                name: "Systemica Institut",
                url: seoConfig.siteUrl,
                telephone: "0731 718 862 40",
                email: "kontakt@systemica-institut.de",
                address: {
                    "@type": "PostalAddress",
                    streetAddress: "Einsteinstraße 35",
                    addressLocality: "Ulm",
                    postalCode: "89077",
                    addressCountry: "DE",
                },
            },
            acceptedPaymentMethod: [
                "http://purl.org/goodrelations/v1#ByBankTransferInAdvance",
                "http://purl.org/goodrelations/v1#ByInvoice",
            ],
            potentialAction: {
                "@type": "BuyAction",
                target: `${seoConfig.siteUrl}/checkout`,
                object: {
                    "@type": "Course",
                    name: "Systemica Institut Curricula",
                    provider: {
                        "@type": "EducationalOrganization",
                        name: "Systemica Institut",
                    },
                },
            },
        },
    ],
});

export const metadata = seoData.metadata;

const Curriculum = () => {
    return (
        <>
            {seoData.structuredData && <JsonLd data={seoData.structuredData} />}
        <div className="grid gap-2 bg-[#fff] pb-12">
            {/* @ts-ignore */}
            <systemica-checkout />
        </div>
        </>
    );
};

export default Curriculum;
