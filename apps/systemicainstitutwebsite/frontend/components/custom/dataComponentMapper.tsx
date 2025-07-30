import Link from "next/link";
import Image from "next/image";

import { metroFont } from "@utils/fonts";

import Paragraph from "@components/custom/Paragraph";
import {
    SectionParagraphType,
    SectionCardType,
    SectionInfoType,
    LeftBorderedSectionType,
    TimeLocationSectionType,
    SimpleCardType,
    ShadedParagraphType,
    DownloadsType,
    InfoEventsType,
} from "@interfaces/index";
import Button from "./Button";

import terminalIcon from "@/public/images/icons/terminal.png";
import timeIcon from "@/public/images/icons/time.svg";
import locationIcon from "@/public/images/icons/location.svg";
import documentIcon from "@/public/images/icons/document.svg";
import downloadBlueIcon from "@/public/images/icons/download-blue.svg";
import NavLink from "./NavLink";
import Heading from "./Heading";

export const SectionParagraph = ({
    section,
    biggerMainColSpan = false,
}: {
    section: SectionParagraphType;
    biggerMainColSpan?: boolean;
}) => (
    <div key={section.title}>
        {section.titleTag &&
            (section.titleTag === "h3" ? (
                <h3
                    className={`${
                        section.size ?? "text-2xl md:text-3xl"
                    } my-6 pt-2 leading-7 text-[#363f4a] md:mt-0 md:pt-10 ${
                        biggerMainColSpan ? "md:leading-7" : "md:leading-10"
                    } ${metroFont.className}`}
                >
                    {section.titleIsLink ? (
                        <Link
                            href={section.titleHref || "/"} // default to home page
                            className="cursor-pointer text-[#363f4a]"
                            target="_blank"
                        >
                            {section.title}
                        </Link>
                    ) : (
                        section.title
                    )}
                </h3>
            ) : (
                <h2
                    className={`${
                        section.size ?? "text-2xl md:text-3xl"
                    } my-6 pt-2 leading-7 text-[#363f4a] md:mt-0 md:pt-10 ${
                        biggerMainColSpan ? "md:leading-7" : "md:leading-10"
                    } ${metroFont.className}`}
                >
                    {section.titleIsLink ? (
                        <Link
                            href={section.titleHref || "/"} // default to home page
                            className="cursor-pointer text-[#363f4a]"
                            target="_blank"
                        >
                            {section.title}
                        </Link>
                    ) : (
                        section.title
                    )}
                </h2>
            ))}

        {!section.titleTag && (
            <h2
                className={`${
                    section.size ?? "text-2xl md:text-3xl"
                } my-6 pt-2 leading-7 text-[#363f4a] md:mt-0 md:pt-10 ${
                    biggerMainColSpan ? "md:leading-7" : "md:leading-10"
                } ${metroFont.className}`}
            >
                {section.titleIsLink ? (
                    <Link
                        href={section.titleHref || "/"} // default to home page
                        className="cursor-pointer text-[#363f4a]"
                        target="_blank"
                    >
                        {section.title}
                    </Link>
                ) : (
                    section.title
                )}
            </h2>
        )}

        <div>
            {/* paragraphs */}
            <div className={`mb-12 grid gap-5 md:mb-6 md:text-lg ${biggerMainColSpan ? "md:pr-10" : ""}`}>
                {section.paragraphs.map((para, idx) => (
                    <Paragraph key={idx} text={para} />
                ))}
            </div>
        </div>
    </div>
);

export const SectionCard = ({
    card,
    bottomImage = false,
    customClasses = "",
}: {
    card: SectionCardType;
    bottomImage?: boolean;
    customClasses?: string;
}) =>
    card.dynamicContent ? (
        <>
            {/* for small screens */}
            <div
                key={card.title}
                className={`relative hidden rounded-xl border border-[#d6d8dc] p-6 pb-0 md:block xl:hidden ${customClasses}`}
            >
                <h6 className="text-[#363f4a]">{card.title}</h6>
                <p>
                    {card.text}
                    <span className="text-[#363f4a]">{card.personName}</span>
                </p>

                <div className="my-5 grid gap-2">
                    {card.links.map((link, index) => (
                        <Link
                            key={index}
                            href={link.href}
                            className="flex items-center justify-start gap-4 font-[500] text-[#1e9091]"
                        >
                            <span>
                                <Image src={link.icon} alt={link.altText} />
                            </span>
                            <span>{link.text}</span>
                        </Link>
                    ))}
                </div>

                <div className={`mx-auto w-fit ${card.absoluteImg ? "bottom-0 right-0 lg:absolute" : ""}`}>
                    {card.image && card.imgAltText && <Image src={card.image} alt={card.imgAltText} />}
                </div>
            </div>

            {/* for large screens */}
            {card.mediaQueryCard && (
                <div
                    key={card.mediaQueryCard.title}
                    className={`relative hidden rounded-xl border border-[#d6d8dc] p-4 xl:block ${customClasses}`}
                >
                    <div className="w-[12rem]">
                        <h6 className="text-[#363f4a]">{card.mediaQueryCard.title}</h6>
                        <p>
                            {card.mediaQueryCard.text}
                            <span className="text-[#363f4a]">{card.mediaQueryCard.personName}</span>
                        </p>

                        <div className="my-5 grid gap-2">
                            {card.mediaQueryCard.links.map((link, index) => (
                                <Link
                                    key={index}
                                    href={link.href}
                                    className="flex items-center justify-start gap-4 font-[500] text-[#1e9091]"
                                >
                                    <span>
                                        <Image src={link.icon} alt={link.altText} />
                                    </span>
                                    <span>{link.text}</span>
                                </Link>
                            ))}
                        </div>
                    </div>

                    <div className={`${card.mediaQueryCard.absoluteImg ? "bottom-0 right-0 w-48 lg:absolute" : ""}`}>
                        {card.mediaQueryCard.image && card.mediaQueryCard.imgAltText && (
                            <Image src={card.mediaQueryCard.image} alt={card.mediaQueryCard.imgAltText} />
                        )}
                    </div>
                </div>
            )}
        </>
    ) : (
        <div
            key={card.title}
            className={`relative rounded-xl border border-[#d6d8dc] ${
                card.unResponsive ? "flex" : ""
            } ${bottomImage ? "flex-col items-start" : ""} ${customClasses} `}
        >
            <div className={`${bottomImage ? "w-full" : "w-[80%]"} p-[5vw] pb-0 sm:p-4`}>
                <h6 className="text-[#363f4a]">{card.title}</h6>
                <p>
                    {card.text} <span className="font-[500] text-[#363f4a]">{card.personName}</span>
                </p>

                <div className={`my-5 grid gap-2 ${card.absoluteImg ? "" : "lg:mb-0 lg:mt-10"}`}>
                    {card.links.map((link, index) => (
                        <Link
                            key={index}
                            href={link.href}
                            className="flex items-center justify-start gap-4 font-[500] text-[#1e9091]"
                        >
                            <span>
                                <Image src={link.icon} alt={link.altText} />
                            </span>
                            <span>{link.text}</span>
                        </Link>
                    ))}
                </div>
            </div>

            <div
                className={`${card.absoluteImg ? "bottom-0 right-0 lg:absolute" : ""} ${bottomImage ? "mx-auto" : ""} `}
            >
                {card.image && card.imgAltText && <Image src={card.image} alt={card.imgAltText} />}
            </div>

            {card.footerTitle && card.footerText && card.footerButtons && (
                <div>
                    <h6 className="text-[#363f4a]">{card.footerTitle}</h6>
                    <p>{card.footerText}</p>

                    <div className="mt-4 flex h-fit flex-wrap items-center justify-between">
                        {card.footerButtons.map((button, index) => (
                            <Button
                                key={index}
                                text={button.text}
                                href={button.href}
                                bgColor={button.bgColor}
                                textColor={button.color}
                            />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );

export const SectionInfo = ({ info }: { info: SectionInfoType }) => (
    <div
        key={info.text}
        className={`border ${info.bg} ${info.border} my-6 flex items-start gap-2 rounded-xl p-4 sm:p-4 md:my-0 md:gap-5`}
    >
        <span className="mt-1 w-16 md:w-28">
            <Image src={info.icon} alt={info.iconAlt} />
        </span>
        <div>
            {info.title && <span className={info.titleColor}>{info.title}</span>}
            <p className={`${info.color}`}>{info.text}</p>
        </div>
    </div>
);

export const LeftBorderSection = ({ section }: { section: LeftBorderedSectionType }) => (
    <div
        key={section.title}
        className="mb-6 flex flex-col gap-4 rounded-lg border border-l-4 border-[#d6d8dc] border-l-[#1e9091] p-5"
    >
        <h2 className={`text-xl leading-7 text-[#363f4a] md:text-2xl md:leading-10 ${metroFont.className}`}>
            {section.title}
        </h2>

        <div>
            <div className="grid gap-3 md:text-lg [&_a]:font-[500]">
                {section.paragraphs.map((para, idx) => (
                    <Paragraph key={idx} text={para} />
                ))}
            </div>
        </div>
    </div>
);

export const TimeLocationCard = ({ section }: { section: TimeLocationSectionType }) => (
    <section className="my-5 mt-10 md:my-0 md:mt-0 md:py-0">
        <Heading text={section.title} size="text-2xl" mdSize="md:text-3xl md:pt-8 lg:pt-8" />

        <div className="flex flex-col gap-5">
            {section.cards.map((card) => (
                <div
                    key={`${card.date}-${card.location}`}
                    className="flex items-center justify-start rounded-xl border border-[#d6d8dc] p-3 sm:p-4"
                >
                    <span>
                        <Image src={terminalIcon} alt="teminal icon" />
                    </span>

                    <div className="ml-4 sm:ml-6">
                        <h5 className="mb-1 font-bold text-[#363f4a]">{card.date}</h5>

                        <div className="flex gap-2 text-sm">
                            <span className="flex flex-wrap items-center gap-1 text-[#363f4a]">
                                <span>
                                    <Image src={timeIcon} alt="time icon" />
                                </span>
                                {card.time}
                            </span>

                            <span className="flex flex-wrap items-center gap-1 text-[#363f4a]">
                                <span>
                                    <Image src={locationIcon} alt="location icon" />
                                </span>
                                {card.location}
                            </span>
                        </div>
                    </div>

                    <div className="ml-auto text-sm">
                        <NavLink href="/kontakt" text="Anmelden" color="text-[#005859]" target="_self" inline />
                    </div>
                </div>
            ))}
        </div>
    </section>
);

export const InfoEventsSection = ({ section }: { section: InfoEventsType }) => {
    const infoEventWidgetProps = {
        ...((section.categories?.length ?? 0) > 0 ? { categories: section.categories?.join(",") } : {}),
    };

    return (
        <section>
            {section.title && <Heading text={section.title} size="text-xl" mdSize="md:text-2xl" />}
            {/* @ts-ignore */}
            <systemica-info-event-widget {...infoEventWidgetProps} />
        </section>
    );
};

export const SimpleCard = ({ card }: { card: SimpleCardType }) => (
    <>
        {card.heading && <Heading text={card.heading} size="text-2xl" mdSize="md:text-3xl md:-mb-2" />}

        <div className={`mt-8 flex flex-col gap-3 rounded-xl bg-[#f8f9fa] p-4 md:mt-2 ${card.heading && ""}`}>
            <h3 className={`text-[#363f4a] ${card.boldTitle && "text-xl font-bold"}`}>{card.title}</h3>

            <span className="md:-mt-2">{card.text}</span>

            {card.link && (
                <NavLink href={card.link.href} text={card.link.text} target="_self" color="text-[#005859]" inline />
            )}

            <div className={`mt-4 md:mx-auto md:mt-6 ${card.boldTitle && "-mb-4"}`}>
                <Image src={card.image} alt={`${card.title} photo`} />
            </div>
        </div>
    </>
);

export const ShadedParagraph = ({ section }: { section: ShadedParagraphType }) => (
    <div className="mt-8 flex flex-col gap-3 rounded-xl bg-[#f8f9fa] p-4 text-[0.9rem] md:mt-14 md:text-[1rem]">
        <span className="font-bold text-[#363f4a] md:text-xl">{section.title}</span>

        <p>{section.content}</p>
    </div>
);

export const DownloadsCard = ({ section }: { section: DownloadsType }) => (
    <section className="mt-0 grid gap-3 md:-mt-6">
        <div className="mt-8 flex flex-col gap-3 rounded-xl bg-[#f2f4f5] p-5 text-[0.9rem] md:mt-7 md:text-[1rem]">
            <span className="mb-3 text-lg font-bold text-[#363f4a] md:text-xl">Downloads</span>

            <div className="grid gap-4">
                {section.files.map((file, index) => (
                    <Link key={index} href={file.link} target="_blank">
                        <div className="group flex items-start gap-2">
                            <Image src={documentIcon} alt="document icon" className="mt-1 block group-hover:hidden" />
                            <Image
                                src={downloadBlueIcon}
                                alt="download icon"
                                className="mt-1 hidden group-hover:block"
                            />

                            <span className="w-full font-semibold text-[#363f4a]">{file.title}</span>
                        </div>
                    </Link>
                ))}
            </div>
        </div>

        <button type="button" className="mt-4 hidden font-semibold md:flex">
            <Link href={section.btn.href} className="flex-1 rounded-full bg-[#005859] px-8 py-3 text-[#fff]">
                {section.btn.text}
            </Link>
        </button>
    </section>
);
