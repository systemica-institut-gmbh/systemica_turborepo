"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Footer = () => {
    const pathname = usePathname();

    return (
        <div className="overflow-hidden">
            <div className="border-t-[2px] border-[#D6D8DC]">
                <div className="m-auto max-w-[1440px] p-[24px_20px_0px_16px] text-left md:p-[24px_20px_0px_28px] lg:p-[36px_0px_0px_54px]">
                    <h1 className="text-[26px] font-bold text-[#282828] md:text-[32px]">Psy-o-mat®</h1>
                    <p className="mt-[11px] max-w-[450px] text-base font-normal leading-[24px] text-[#282828] md:text-lg">
                        Der Psy-o-mat® ermittelt Ihre Passung zum jeweiligen Psychotherapieverfahren:
                    </p>
                    <div className="flex flex-col md:flex-row">
                        <div>
                            <div className="mt-[24px] flex flex-col md:flex-row md:gap-[90px] lg:gap-[150px] xl:gap-[194px]">
                                <ul>
                                    <li className="mb-[7px] mr-5 overflow-visible md:mb-[12px]">
                                        <Link
                                            href="/verhaltenstherapie"
                                            className={`my-[12px] text-base font-normal leading-[24px] hover:text-[#EA3B4A] md:text-lg ${pathname === "/verhaltenstherapie" ? "text-[#EA3B4A]" : "text-[#282828]"}`}
                                        >
                                            Verhaltenstherapie
                                        </Link>
                                    </li>
                                    <li className="mb-[7px] md:mb-[12px]">
                                        <Link
                                            href="/systemischetherapie"
                                            className={`my-[12px] text-base font-normal leading-[24px] text-[#282828] hover:text-[#EA3B4A] md:text-lg ${pathname == "/systemischetherapie" ? "text-[#EA3B4A]" : "text-[#282828]"}`}
                                        >
                                            Systemische Therapie
                                        </Link>
                                    </li>
                                    <li className="mb-[7px] md:mb-[12px]">
                                        <Link
                                            href="/psychoanalyse"
                                            className={`my-[12px] text-base font-normal leading-[24px] text-[#282828] hover:text-[#EA3B4A] md:text-lg ${pathname == "/psychoanalyse" ? "text-[#EA3B4A]" : "text-[#282828]"}`}
                                        >
                                            Psychoanalyse
                                        </Link>
                                    </li>
                                    <li className="mb-[7px] md:mb-[12px]">
                                        <Link
                                            href="/tiefenpsychologie"
                                            className={`my-[12px] text-base font-normal leading-[24px] text-[#282828] hover:text-[#EA3B4A] md:text-lg ${pathname == "/tiefenpsychologie" ? "text-[#EA3B4A]" : "text-[#282828]"}`}
                                        >
                                            Tiefenpsychologie
                                        </Link>
                                    </li>
                                </ul>

                                <ul className="lg:ml-[-60px] lg:mr-[40px] xl:ml-[-15px]">
                                    <li className="mb-[7px] md:mb-[12px]">
                                        <Link
                                            href="/"
                                            className={`my-[12px] text-base font-normal leading-[24px] hover:text-[#EA3B4A] hover:underline md:text-lg ${pathname === "/" ? "text-[#EA3B4A]" : "text-[#282828]"}`}
                                        >
                                            Psy-o-mat®
                                        </Link>
                                    </li>
                                    <li className="mb-[7px] md:mb-[12px]">
                                        <Link
                                            href="/kontakt"
                                            className={`my-[12px] text-base font-normal leading-[24px] hover:text-[#EA3B4A] hover:underline md:text-lg ${pathname === "/kontakt" ? "text-[#EA3B4A]" : "text-[#282828]"}`}
                                        >
                                            Kontakt
                                        </Link>
                                    </li>
                                    <li className="mb-[7px] md:mb-[12px]">
                                        <Link
                                            href="/impressum"
                                            className={`my-[12px] text-base font-normal leading-[24px] hover:text-[#EA3B4A] hover:underline md:text-lg ${pathname === "/impressum" ? "text-[#EA3B4A]" : "text-[#282828]"}`}
                                        >
                                            Impressum
                                        </Link>
                                    </li>
                                    <li className="mb-[7px] md:mb-[12px]">
                                        <Link
                                            href="/datenschutz"
                                            className={`my-[12px] text-base font-normal leading-[24px] hover:text-[#EA3B4A] hover:underline md:text-lg ${pathname === "/datenschutz" ? "text-[#EA3B4A]" : "text-[#282828]"}`}
                                        >
                                            Datenschutz
                                        </Link>
                                    </li>
                                </ul>
                                <p className="mb-[25px] mt-[14px] text-base font-normal text-[#282828] md:mt-[24px] md:hidden md:text-lg">
                                    © Psy-o-mat® seit 2022. Alle Rechte vorbehalten.
                                </p>
                                <div className="relative flex sm:mb-[12px] sm:mt-[-22px] md:mt-[-134px] lg:mt-0">
                                    <div className="mb-[50px] flex flex-col gap-3 md:mb-0 md:ml-0 md:mr-0 md:w-[min-content] md:justify-center lg:ml-[-60px] lg:mr-[40px] lg:w-auto lg:justify-between xl:ml-4 xl:mr-0">
                                        <h6 className="text-base font-semibold leading-[24px] text-[#EA3B4A] md:text-lg">
                                            Von uns empfohlen
                                        </h6>
                                        <p className="max-w-[220px] text-base font-medium text-[#282828] md:max-w-[260px] md:text-lg lg:max-w-[280px] xl:max-w-[320px]">
                                            Psychotherapieausbildung bei Systemica in Ulm, Stuttgart und Karlsruhe.
                                        </p>
                                        <Link
                                            href="https://systemica-institut.de"
                                            className="text-base font-normal text-[#EA3B4A] hover:text-[#EA3B4A] md:text-lg"
                                        >
                                            www.systemica-institut.de
                                        </Link>
                                    </div>
                                    <Image
                                        width={175}
                                        height={175}
                                        src="/Assets/Images/Woman.png"
                                        alt="WomanImg"
                                        className="absolute bottom-0 right-0 w-[175px] sm:right-[200px] md:!bottom-[-95px] md:right-[-112px] lg:!bottom-[-60px] lg:right-[-165px] lg:w-[215px] xl:right-[-220px]"
                                    />
                                </div>
                            </div>
                            <p className="hidden pb-[40px] text-base font-normal text-[#282828] md:block md:text-lg">
                                © Psy-o-mat® seit 2022. Alle Rechte vorbehalten.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Footer;
