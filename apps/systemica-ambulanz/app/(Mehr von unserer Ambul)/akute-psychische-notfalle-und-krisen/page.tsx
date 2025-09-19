import Image from "next/image";
import Link from "next/link";

import Heading from "@/components/custom/Heading";
import Tables from "./Tables";
import externalLinkIcon from "@/public/images/icons/external-link.svg";
import { generateMetadataFactory } from "@rrfo/seo/nextjs";
import { createPageMetadata } from "@/config/seo";

export const generateMetadata = generateMetadataFactory(async () => {
    const title = "Akute Psychische Notfälle Und Krisen | Systemica Ambulanz";
    const description =
        "Psychische Notfälle | Falls Sie dringend Hilfe benötigen, haben wir Ihnen Nummern zusammengestellt. In Notfällen können Sie auch 112 wählen.";

    return createPageMetadata(title, description);
}) as any;

const AkutePsychischeNotfalleUndKrisen = () => {
    return (
        <div className="-mt-10 mb-14 bg-[#fff] pt-10 md:-mt-16 md:mb-20 md:pt-10">
            <section className="mx-auto mt-5 flex w-screen max-w-6xl grid-cols-9 flex-col gap-8 p-4 md:grid md:text-lg">
                <Heading
                    text={"Akute psychische Notfälle und Krisen"}
                    size="text-3xl col-start-1 col-span-6"
                    mdSize="md:text-[2.6rem] md:w-[130%]"
                />

                <p className="col-span-5 row-start-2 -mt-6 mb-6 sm:mb-1 sm:mt-0">
                    Im Folgenden haben wir für Sie verschiedene Kontaktmöglichkeiten für akute psychische Notfälle und
                    Krisen zusammengestellt. Alle Telefonnummern und Chatangebote sind in der Regel kostenfrei für Sie
                    verfügbar.
                </p>

                <Tables />

                <div className="col-span-5 row-start-4 md:mb-10 md:mt-10">
                    <p>Weitere Möglichkeiten zur Hilfe finden Sie unter:</p>
                    <Link
                        href={"https://seelenchaos.de/selbsthilfe-und-psyche/notfallnummern-psyche/"}
                        className="text-[#1e9091]"
                    >
                        https://seelenchaos.de/selbsthilfe-und-psyche/notfallnummern-psyche/
                        <span>
                            <Image src={externalLinkIcon} alt="external link icon" className="inline-block" />
                        </span>
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default AkutePsychischeNotfalleUndKrisen;
