
import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";
import Image from "next/image";

import Heading from "@/components/custom/Heading";
import { checkedText, conferenceRoopPros, seminarDetails } from "./data";
import PageTable from "./PageTable";
import seminarRoomImg from "@/public/images/photos/seminar-room.png";
import checkmarkIcon from "@/public/images/icons/checkmark.svg";
import CustomFormAndCard from "@/components/custom/CustomFormAndCard";

const seoData = createSEO({
    title: "Seminarraum Ulm mieten | Tagungsraum Söflingen mit moderner Technik",
    description:
        "Seminarraum Ulm in Söflingen mieten: 95 qm Tagungsraum mit Beamer, WLAN, Küche. Flexible Bestuhlung für 8-24 Personen. Nähe Fluss Blau, kostenfreie Parkplätze. Ab 100€ für 5 Stunden.",
    canonical: `${seoConfig.siteUrl}/seminarraum`,
    openGraph: {
        title: "Seminarraum Ulm mieten - Tagungsraum mit moderner Ausstattung",
        description:
            "Mieten Sie unseren hochwertigen Seminarraum in Ulm-Söflingen: 95 qm, moderne Technik, flexible Bestuhlung, kostenfreie Getränke und Parkplätze.",
        type: "website",
        url: `${seoConfig.siteUrl}/seminarraum`,
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "EventVenue",
            "@id": `${seoConfig.siteUrl}/seminarraum#venue`,
            name: "Seminarraum Ulm - Systemica Institut",
            description:
                "Moderner Tagungsraum in Ulm-Söflingen mit 95 qm Fläche, Beamer, WLAN und flexibler Bestuhlung",
            address: {
                "@type": "PostalAddress",
                streetAddress: "Einsteinstraße 35",
                addressLocality: "Ulm",
                addressRegion: "Söflingen",
                postalCode: "89077",
                addressCountry: "DE",
            },
            telephone: "0731 718 862 40",
            email: "kontakt@systemica-institut.de",
            openingHours: ["Mo-Fr 09:00-22:00", "Sa-So 09:00-18:00"],
            maximumAttendeeCapacity: 24,
            amenityFeature: [
                {
                    "@type": "LocationFeatureSpecification",
                    name: "Hochkontrastleinwand mit Ultranahdistanzbeamer",
                    value: true,
                },
                {
                    "@type": "LocationFeatureSpecification",
                    name: "High-Speed-WLAN",
                    value: true,
                },
                {
                    "@type": "LocationFeatureSpecification",
                    name: "Flipchart mit Moderatorenkoffer",
                    value: true,
                },
                {
                    "@type": "LocationFeatureSpecification",
                    name: "Kostenfreie Heißgetränke",
                    value: true,
                },
                {
                    "@type": "LocationFeatureSpecification",
                    name: "Kostenfreie Parkplätze",
                    value: true,
                },
                {
                    "@type": "LocationFeatureSpecification",
                    name: "Ausgestattete Küche",
                    value: true,
                },
                {
                    "@type": "LocationFeatureSpecification",
                    name: "Flexible Bestuhlung",
                    value: true,
                },
            ],
            priceRange: "€100-€500",
            containsPlace: {
                "@type": "Room",
                name: "Hauptseminarraum",
                floorSize: {
                    "@type": "QuantitativeValue",
                    value: 65,
                    unitCode: "MTK",
                },
            },
            keywords: [
                "Seminarraum Ulm",
                "Tagungsraum Ulm",
                "Seminarraum mieten Ulm",
                "Tagungsraum Söflingen",
                "Veranstaltungsraum Ulm",
                "Workshop Raum Ulm",
            ],
            geo: {
                "@type": "GeoCoordinates",
                address: "Einsteinstraße 35, 89077 Ulm",
            },
        },
    ],
});

export const metadata = seoData.metadata;

const Seminarraum = () => {
    return (
        <>
            {seoData.structuredData && <JsonLd data={seoData.structuredData} />}
        <div className="bg-[#fff]">
            <Image src={seminarRoomImg} alt="seminar room with chairs" className="mt-1 md:-mt-3 lg:w-screen" />

            <section className="bg-[#f8f9fa] px-4 py-10 md:pb-20">
                <div className="mx-auto max-w-2xl text-center">
                    <Heading text="Seminarraum Ulm" size="text-3xl" mdSize="md:text-4xl" tag="h1" />

                    <h3 className="text-lg font-[500] md:text-2xl">Seminarraum Ulm</h3>

                    <p className="mt-4 md:text-lg">
                        Zur Buchung des Seminarraum Ulm können Sie unser Kontaktformular nutzen oder uns anrufen. Wir
                        freuen uns darauf Sie bei uns begrüßen zu dürfen.
                    </p>
                </div>
            </section>

            <section className="mx-auto max-w-6xl px-4 py-10 md:pb-20 md:text-lg">
                <Heading text="Was für uns spricht" size="text-2xl text-center" mdSize="md:text-3xl hidden md:block" />

                <div className="grid gap-8 md:mt-10 md:grid-cols-3">
                    {seminarDetails.map((detail, index) => (
                        <div key={index}>
                            <h3 className="text-xl font-bold text-[#363f4a] md:text-2xl">{detail.title}</h3>

                            <div className="mt-4">{detail.description}</div>
                        </div>
                    ))}

                    <div className="flex flex-col gap-5">
                        <h3 className="text-xl font-bold text-[#363f4a] md:text-2xl">
                            Preise <span className="text-[0.8rem] font-normal text-[#6f7680]">zzgl. MwSt.</span>
                        </h3>

                        <PageTable />

                        <p>
                            Der Seminarraum kann von Montag bis Freitag (9-22 Uhr) und am Wochenende (9-18 Uhr) flexibel
                            angemietet werden.
                        </p>
                    </div>
                </div>
            </section>

            <section className="bg-[#eff8f8] py-8 md:pb-20">
                <div className="mx-auto max-w-6xl p-4">
                    <Heading
                        text="Was für unseren Seminarraum Ulm spricht"
                        size="text-2xl text-center"
                        mdSize="md:text-4xl"
                    />

                    <div className="mt-5 grid gap-4 md:mt-20 md:grid-cols-3 md:gap-y-20">
                        {checkedText.map((text, index) => (
                            <div key={index} className="grid gap-2">
                                <Image src={checkmarkIcon} alt="checkmark icon" className="w-5 md:w-8" />

                                <p className="md:text-lg">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="px-4 py-10 md:pb-20">
                <div className="mx-auto max-w-4xl text-center">
                    <Heading text="Der Tagungsraum Ulm - verschiedene Konzepte" size="text-2xl" mdSize="md:text-3xl" />

                    <p className="mt-4 md:text-lg">
                        Sie selbst bestimmen das Raumkonzept und die Funktion. Der Tagungsraum Ulm passt sich
                        individuell und flexibel Ihren Gegebenheiten an.
                    </p>

                    <div className="mx-auto mt-10 flex max-w-fit flex-wrap justify-between gap-5 px-5 md:gap-10">
                        {conferenceRoopPros.map((pro, index) => (
                            <div key={index} className="mt-4 flex flex-col items-center gap-4">
                                <Image src={pro.image} alt="conference room pro" />

                                <p>{pro.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="bg-[#f8f9fa] px-4 py-10 md:pb-20">
                <div className="mx-auto max-w-2xl md:text-center">
                    <Heading text="Über uns und den Tagungsraum Ulm" size="text-2xl" mdSize="md:text-3xl" />

                    <p className="mt-4 md:text-lg">
                        Wir sind ein innovatives und junges Weiterbildungsinstitut, das systemisch fundierte Aus-, Fort-
                        und Weiterbildungen für Psychotherapeut:innen, Ärzt:innen und andere therapienahe Berufe
                        anbietet. In unserem Tagungsraum in Ulm finden unsere praxisnahen Lehrveranstaltungen statt. Wir
                        nutzen den Raum üblicherweise nur am Wochenende und können Ihnen somit ein unschlagbares Angebot
                        für den hochwertigen Tagungsraum Ulm machen.
                    </p>
                </div>
            </section>

            <CustomFormAndCard
                heading="Wir freuen uns auf Ihre Anfrage"
                text="Sehr gerne beantworten wir Ihre Fragen. Schreiben Sie
              uns eine kurze Nachricht oder rufen Sie uns an. Wir
              werden uns umgehend bei Ihnen melden."
                sendBtnText="Nachricht absenden"
            />
        </div>
        </>
    );
};

export default Seminarraum;
