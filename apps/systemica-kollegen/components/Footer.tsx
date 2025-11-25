import Image from "next/image";

export function Footer() {
    return (
        <footer className="w-full bg-[#C5D5D0]">
            <div className="container mx-auto px-8 py-16 sm:px-10 lg:px-20 lg:py-20 xl:px-28">
                <div className="mb-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-12">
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
                            <h3 className="font-playfair text-[24px] font-semibold leading-[31px] text-[#203541]">
                                contact
                            </h3>
                            <div className="space-y-2 text-gray-700">
                                <p className="font-poppins text-[16px] font-light leading-[24px]">
                                    Telephone: +49 (0)391 59778118
                                </p>
                                <p className="font-poppins text-[16px] font-light leading-[24px]">
                                    Email: info@die-ambulanz-magdeburg.de
                                </p>
                                <p className="font-poppins mt-4 text-[16px] font-light leading-[24px]">
                                    Monday-Tuesday 9am - 12pm
                                </p>
                            </div>
                            <button className="font-poppins bg-[#E07856] px-8 py-2 text-[16px] font-light leading-[24px] text-white transition-colors hover:bg-[#d66a48]">
                                Schedule a meeting
                            </button>
                        </div>
                    </div>

                    {/* Overview Column */}
                    <div>
                        <h3 className="font-playfair mb-6 text-[24px] font-semibold leading-[31px] text-[#203541]">
                            Overview
                        </h3>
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
                                className="font-poppins block text-[16px] font-light leading-[24px] text-[#E07856] transition-colors hover:text-[#d66a48]"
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
                        <h3 className="font-playfair mb-6 text-[24px] font-semibold leading-[31px] text-[#203541]">
                            Address
                        </h3>
                        <address className="not-italic text-gray-700">
                            <p className="font-poppins text-[16px] font-light leading-[24px]">
                                Systemica & Kolleg:innen,
                            </p>
                            <p className="font-poppins text-[16px] font-light leading-[24px]">Münsterplatz 40,</p>
                            <p className="font-poppins text-[16px] font-light leading-[24px]">89073 Ulm</p>
                        </address>
                    </div>
                </div>

                {/* Copyright */}
                <div className="font-poppins text-[16px] font-light leading-[24px] text-gray-700">
                    © 2025 Systemica & Kolleg:innen
                </div>
            </div>
        </footer>
    );
}
