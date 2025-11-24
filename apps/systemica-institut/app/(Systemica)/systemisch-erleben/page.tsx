
import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";

import MainSection from "@/components/custom/MainSection";
import { cardsOnBlueBg, heroSection, videoCards } from "./data";
import SystemicaLogoVideo from "@/components/custom/LogoVideo";
import Heading from "@/components/custom/Heading";
import CustomCarousel from "@/components/custom/carousel";

import VideoCard from "./VideoCard";
import SectionFooter from "@/components/custom/SectionFooter";
import CarouselCustomCard from "@/components/custom/carousel/CarouselCustomCard";
import Link from "next/link";

const seoData = createSEO({
    title: "Systemisch Erleben - Videobeiträge und Einblicke | Systemica Institut",
    description:
        "Videobeiträge geben Einblicke in unsere systemische Denk- und Arbeitsweise. Infoveranstaltungen, Fachvorträge und Praktikumsmöglichkeiten am Systemica Institut.",
    canonical: `${seoConfig.siteUrl}/systemisch-erleben`,
    openGraph: {
        title: "Systemisch Erleben - Systemica Institut",
        description:
            "Kostenfreie Videobeiträge zur systemischen Therapie, Infoveranstaltungen und Praktikumsmöglichkeiten für angehende Psychotherapeuten.",
        type: "website",
        url: `${seoConfig.siteUrl}/systemisch-erleben`,
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "VideoObject",
            "@id": `${seoConfig.siteUrl}/systemisch-erleben#video1`,
            name: "Aus-, Fort- und Weiterbildung zur Psychotherapeut:in am Systemica Institut",
            description:
                "Der Vortrag stellt neben einer kurzen Vorstellung der Systemischen Therapie, den Aufbau der Ausbildung zur Psychologischen Psychotherapeut:in sowie die Besonderheiten in der Aus- und Weiterbildung am Systemica Institut vor.",
            duration: "PT45M3S",
            presenter: {
                "@type": "Person",
                name: "Dominik Rotter",
            },
            educationalLevel: "Professional Development",
            educationalUse: "Training",
        },
    ],
});

export const metadata = seoData.metadata;

const SystemischErleben = () => {
    return (
        <>
            {seoData.structuredData && <JsonLd data={seoData.structuredData} />}
        <div className="grid gap-2 bg-[#fff]">
            <div>
                <MainSection
                    section={heroSection}
                    wide={2}
                    index={0}
                    hasCta={false}
                    customClasses="py-10 mr-8 md:mr-0"
                />
            </div>

            <section className="mx-auto max-w-5xl">
                <div className="mx-auto mr-8 md:mr-0">
                    <SystemicaLogoVideo loop={false} />
                </div>

                <div className="mx-auto mr-8 p-4 pb-10 md:mr-0 md:pb-20 md:text-center">
                    <Heading
                        text={"Systemisch erleben und lernen"}
                        size="text-2xl"
                        mdSize="md:text-4xl max-w-4xl mx-auto"
                    />

                    <p className="mx-auto max-w-4xl md:px-6 md:text-xl md:leading-9">
                        Die systemische Sichtweise ist häufig völlig überraschend und konträr zum traditionellen
                        defizitorientierten medizinischen Krankheitsverständnis, das schwieriges und problematisches
                        Erleben und Verhalten immer auf eine Störung zurückführt. In unseren kostenfreien Videobeiträgen
                        möchten wir Ihnen zeigen, wie aus psychischen Symptomen Phänomene werden, die in einem Kontext
                        verrückt, dysfunktional oder maladaptiv wirken und in einem anderen Kontext als funktionaler
                        Bewältigungs- und Lösungsversuch gesehen werden können. Wir möchten Sie mitnehmen und Ihnen
                        demonstrieren wie die moderne{" "}
                        <Link href={"/systemische-psychotherapie"} className="font-[500] text-[#1e9091]">
                            systemische Psychotherapie
                        </Link>{" "}
                        den Spannungskonflikt von stigmatisierenden psychischen Diagnosen in einer Sowohl-als-auch
                        Haltung löst, wie andere Sichtweisen neue Möglichkeitsräume eröffnen und Psychotherapie als ein
                        ressourcen- und lösungsorientierter Prozess neu gedacht werden kann.
                    </p>
                </div>
            </section>

            {/* carousel section */}
            <section className="bg-[#eff8f8] py-10">
                <div className="mx-auto max-w-[90rem]">
                    <Heading
                        text={"Was wir Ihnen anbieten können"}
                        size="text-2xl"
                        mdSize="md:text-4xl px-4 md:text-center mr-8 md:mr-0"
                    />

                    <div className="md:hidden">
                        <CustomCarousel cards={cardsOnBlueBg} bg="bg-[#eff8f8]" cardsBg="bg-[#fff]" />
                    </div>

                    <div className="hidden md:mx-10 md:mb-5 md:grid md:grid-cols-3 md:py-10 lg:mx-0">
                        {cardsOnBlueBg.map((card, index) => (
                            <CarouselCustomCard key={index} card={card} cardsBg="bg-[#fff]" />
                        ))}
                    </div>
                </div>
            </section>

            {/* video section */}
            <section className="mx-auto max-w-6xl p-4 py-10">
                <div className="mr-8 max-w-xl md:mr-0">
                    <Heading text={"Unsere Videobeiträge"} size="text-2xl" mdSize="md:text-4xl" />

                    <p className="md:text-lg">
                        Bitte beachten Sie, dass unsere kostenfreien Videobeiträge zum Teil sich überschneidende Inhalte
                        haben, da diese jeweils für sich selbst als Angebot abgeschlossen und erfahrbar sein sollen.
                    </p>
                </div>

                <div className="md:hidden">
                    <CustomCarousel cards={videoCards} bg="bg-[#fff]" cardsBg="bg-[#fff]" />
                </div>

                <div className="mb-10 hidden md:mb-20 md:grid md:grid-cols-2 md:justify-between md:gap-16 md:py-20">
                    {videoCards.map((video, index) => (
                        <VideoCard key={index} video={video} />
                    ))}
                </div>
            </section>

            <div className="md:mt-20">
                <SectionFooter />
            </div>
        </div>
        </>
    );
};

export default SystemischErleben;
