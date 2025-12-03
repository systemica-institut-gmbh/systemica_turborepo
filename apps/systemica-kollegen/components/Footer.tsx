import Image from "next/image";
import { Heading, Text } from "./ui/typography";

export function Footer() {
    return (
        <footer className="bg-light-teal w-full">
            <div className="py-16 lg:container lg:mx-auto lg:px-4 lg:py-20 xl:px-16 2xl:px-24">
                <div className="mb-16 grid grid-cols-1 gap-8 mx-6 sm:mx-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-12 lg:mx-0">
                    {/* Brand & Contact Column */}
                    <div>
                        <div className="mb-8">
                            <Image
                                src="/logo/systemica-white.svg"
                                alt="Systemica Logo"
                                width={200}
                                height={60}
                                className="h-12 w-auto"
                            />
                        </div>
                        <div className="space-y-6">
                            <Heading
                                level="h4"
                                weight="semibold"
                                className="font-playfair text-dark-teal text-[24px] leading-[31px]"
                            >
                                contact
                            </Heading>
                            <div className="space-y-2 text-gray-700">
                                <Text
                                    variant="medium"
                                    weight="normal"
                                    className="font-poppins text-[16px] leading-[24px]"
                                >
                                    Telephone: +49 (0)391 59778118
                                </Text>
                                <Text
                                    variant="medium"
                                    weight="normal"
                                    className="font-poppins text-[16px] leading-[24px]"
                                >
                                    Email: info@die-ambulanz-magdeburg.de
                                </Text>
                                <Text
                                    variant="medium"
                                    weight="normal"
                                    className="font-poppins mt-4 text-[16px] leading-[24px]"
                                >
                                    Monday-Tuesday 9am - 12pm
                                </Text>
                            </div>
                            <button className="font-poppins bg-coral hover:bg-coral-dark px-8 py-2 text-[16px] font-light leading-[24px] text-white transition-colors">
                                Schedule a meeting
                            </button>
                        </div>
                    </div>

                    {/* Overview Column */}
                    <div>
                        <Heading
                            level="h4"
                            weight="semibold"
                            className="font-playfair text-dark-teal mb-6 text-[24px] leading-[31px]"
                        >
                            Overview
                        </Heading>
                        <nav className="space-y-5">
                            <a
                                href="#welcome"
                                className="font-poppins block text-[16px] font-light leading-[24px] text-gray-700 transition-colors hover:text-gray-900"
                            >
                                Welcome
                            </a>
                            <a
                                href="#psychotherapy"
                                className="font-poppins block text-[16px] font-light leading-[24px] text-gray-700 transition-colors hover:text-gray-900"
                            >
                                Outpatient psychotherapy
                            </a>
                            <a
                                href="#team"
                                className="font-poppins block text-[16px] font-light leading-[24px] text-gray-700 transition-colors hover:text-gray-900"
                            >
                                Ambulance & Team
                            </a>
                            <a
                                href="#offers"
                                className="font-poppins text-coral hover:text-coral-dark block text-[16px] font-light leading-[24px] transition-colors"
                            >
                                Additional offers
                            </a>
                            <a
                                href="#contact"
                                className="font-poppins block text-[16px] font-light leading-[24px] text-gray-700 transition-colors hover:text-gray-900"
                            >
                                contact
                            </a>
                            <a
                                href="#imprint"
                                className="font-poppins block text-[16px] font-light leading-[24px] text-gray-700 transition-colors hover:text-gray-900"
                            >
                                imprint
                            </a>
                            <a
                                href="#data-protection"
                                className="font-poppins block text-[16px] font-light leading-[24px] text-gray-700 transition-colors hover:text-gray-900"
                            >
                                Data protection
                            </a>
                        </nav>
                    </div>

                    {/* Address Column */}
                    <div>
                        <Heading
                            level="h4"
                            weight="semibold"
                            className="font-playfair text-dark-teal mb-6 text-[24px] leading-[31px]"
                        >
                            Address
                        </Heading>
                        <address className="not-italic text-gray-700">
                            <Text variant="medium" weight="normal" className="font-poppins text-[16px] leading-[24px]">
                                Systemica & Kolleg:innen,
                            </Text>
                            <Text variant="medium" weight="normal" className="font-poppins text-[16px] leading-[24px]">
                                Münsterplatz 40,
                            </Text>
                            <Text variant="medium" weight="normal" className="font-poppins text-[16px] leading-[24px]">
                                89073 Ulm
                            </Text>
                        </address>
                    </div>
                </div>

                {/* Copyright */}
                <Text
                    variant="medium"
                    weight="normal"
                    className="font-poppins text-[16px] leading-[24px] text-gray-700 mx-6 sm:mx-8 lg:mx-0"
                >
                    © 2025 Systemica & Kolleg:innen
                </Text>
            </div>
        </footer>
    );
}
