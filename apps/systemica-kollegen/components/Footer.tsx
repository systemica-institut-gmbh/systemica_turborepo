"use client";

import { useState } from "react";
import Image from "next/image";

export function Footer() {
    const [email, setEmail] = useState("");
    const [agreedToPrivacy, setAgreedToPrivacy] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Handle newsletter subscription
        console.log("Newsletter subscription:", { email, agreedToPrivacy });
    };

    return (
        <footer className="w-full bg-[#C5D5D0]">
            <div className="container mx-auto px-8 py-16 sm:px-10 lg:px-20 lg:py-20 xl:px-28">
                <div className="mb-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-12">
                    {/* Brand & Contact Column */}
                    <div className="lg:pl-8 xl:pl-12">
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
                            <h3 className="text-xl font-semibold text-gray-800">contact</h3>
                            <div className="space-y-2 text-gray-700">
                                <p className="text-sm">Telephone: +49 (0)391 59778118</p>
                                <p className="text-sm">Email: info@die-ambulanz-magdeburg.de</p>
                                <p className="mt-4 text-sm">Monday-Tuesday 9am - 12pm</p>
                            </div>
                            <button className="bg-[#E07856] px-8 py-3 text-sm text-white transition-colors hover:bg-[#d66a48]">
                                Schedule a meeting
                            </button>
                        </div>
                    </div>

                    {/* Overview Column */}
                    <div>
                        <h3 className="mb-6 text-xl font-semibold text-gray-800">Overview</h3>
                        <nav className="space-y-3">
                            <a
                                href="#welcome"
                                className="block text-sm text-gray-700 transition-colors hover:text-gray-900"
                            >
                                Welcome
                            </a>
                            <a
                                href="#psychotherapy"
                                className="block text-sm text-gray-700 transition-colors hover:text-gray-900"
                            >
                                Outpatient psychotherapy
                            </a>
                            <a
                                href="#team"
                                className="block text-sm text-gray-700 transition-colors hover:text-gray-900"
                            >
                                Ambulance & Team
                            </a>
                            <a
                                href="#offers"
                                className="block text-sm text-[#E07856] transition-colors hover:text-[#d66a48]"
                            >
                                Additional offers
                            </a>
                            <a
                                href="#contact"
                                className="block text-sm text-gray-700 transition-colors hover:text-gray-900"
                            >
                                contact
                            </a>
                            <a
                                href="#imprint"
                                className="block text-sm text-gray-700 transition-colors hover:text-gray-900"
                            >
                                imprint
                            </a>
                            <a
                                href="#data-protection"
                                className="block text-sm text-gray-700 transition-colors hover:text-gray-900"
                            >
                                Data protection
                            </a>
                        </nav>
                    </div>

                    {/* Address Column */}
                    <div>
                        <h3 className="mb-6 text-xl font-semibold text-gray-800">Address</h3>
                        <address className="space-y-1 text-sm not-italic text-gray-700">
                            <p>Outpatient Clinic for Mental Health,</p>
                            <p>Hegelstraße 18,</p>
                            <p>39104 Magdeburg</p>
                        </address>
                    </div>

                    {/* Newsletter Column */}
                    <div className="lg:pr-8 xl:pr-12">
                        <h3 className="mb-6 text-xl font-semibold text-gray-800">Subscribe to Newsletter</h3>
                        <p className="mb-6 text-sm text-gray-700">
                            In our newsletter, we provide information about our work on topics related to mental health.
                        </p>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <input
                                type="email"
                                placeholder="e-mail"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full bg-white px-4 py-3 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#E07856]"
                                required
                            />
                            <label className="flex cursor-pointer items-start gap-2 text-sm text-gray-700">
                                <input
                                    type="checkbox"
                                    checked={agreedToPrivacy}
                                    onChange={(e) => setAgreedToPrivacy(e.target.checked)}
                                    className="mt-1 accent-[#E07856]"
                                    required
                                />
                                <span>
                                    I agree to the{" "}
                                    <a
                                        href="#privacy"
                                        className="text-[#E07856] transition-colors hover:text-[#d66a48]"
                                    >
                                        privacy policy
                                    </a>{" "}
                                    and would like to receive the free newsletter.
                                </span>
                            </label>
                            <button
                                type="submit"
                                className="w-full bg-[#E07856] py-3 text-sm text-white transition-colors hover:bg-[#d66a48]"
                            >
                                Send
                            </button>
                        </form>
                    </div>
                </div>

                {/* Copyright */}
                <div className="text-sm text-gray-700">© 2025 Outpatient Clinic for Mental Health in Magdeburg</div>
            </div>
        </footer>
    );
}
