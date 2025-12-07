"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@repo/utils";
import { Heading, Text } from "./ui/typography";

export function Footer() {
    const pathname = usePathname();
    const router = useRouter();

    const isItemActive = (itemUrl: string) => {
        if (pathname === itemUrl) return true;
        if (itemUrl === "/team" && pathname.startsWith("/team/")) {
            return true;
        }
        if (pathname.startsWith(`${itemUrl}/`)) {
            return true;
        }
        return false;
    };

    return (
        <footer className="bg-light-teal w-full">
            <div className="container py-16 lg:py-20">
                <div className="mx-6 mb-16 grid grid-cols-1 gap-8 sm:mx-8 md:grid-cols-2 lg:mx-0 lg:grid-cols-3 lg:gap-12 lg:px-4 xl:px-16 2xl:px-24">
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
                                suppressHydrationWarning
                            >
                                Kontakt
                            </Heading>
                            <div className="space-y-2 text-gray-700">
                                <Text variant="body" weight="light">
                                    Telephone: +49 (0)391 59778118
                                </Text>
                                <Text variant="body" weight="light">
                                    Email: info@die-ambulanz-magdeburg.de
                                </Text>
                                <Text variant="body" weight="light">
                                    Monday-Tuesday 9am - 12pm
                                </Text>
                            </div>
                            <button
                                onClick={() => router.push("/terminvereinbarung")}
                                className="font-poppins bg-coral hover:bg-coral-dark w-full px-8 py-2 font-light leading-[24px] text-white transition-colors"
                            >
                                <Text variant="body" weight="light" className="text-white">
                                    Termin vereinbaren
                                </Text>
                            </button>
                        </div>
                    </div>

                    {/* Overview Column */}
                    <div>
                        <Heading
                            level="h4"
                            weight="semibold"
                            className="font-playfair text-dark-teal mb-6 text-[24px] leading-[31px]"
                            suppressHydrationWarning
                        >
                            Übersicht
                        </Heading>
                        <nav className="space-y-5">
                            <Link href="/" className="block">
                                <Text
                                    variant="body"
                                    weight="light"
                                    className={cn(
                                        "hover:text-orange-accent transition-colors",
                                        isItemActive("/") && "text-orange-accent"
                                    )}
                                >
                                    Willkommen
                                </Text>
                            </Link>
                            <Link href="/leistungen" className="block">
                                <Text
                                    variant="body"
                                    weight="light"
                                    className={cn(
                                        "hover:text-orange-accent transition-colors",
                                        isItemActive("/leistungen") && "text-orange-accent"
                                    )}
                                >
                                    Leistungen & Kosten
                                </Text>
                            </Link>
                            <Link href="/team" className="block">
                                <Text
                                    variant="body"
                                    weight="light"
                                    className={cn(
                                        "hover:text-orange-accent transition-colors",
                                        isItemActive("/team") && "text-orange-accent"
                                    )}
                                >
                                    Team
                                </Text>
                            </Link>
                            <Link href="/kontakt" className="block">
                                <Text
                                    variant="body"
                                    weight="light"
                                    className={cn(
                                        "hover:text-orange-accent transition-colors",
                                        isItemActive("/kontakt") && "text-orange-accent"
                                    )}
                                >
                                    Kontakt
                                </Text>
                            </Link>
                            <Link href="/terminvereinbarung" className="block">
                                <Text
                                    variant="body"
                                    weight="light"
                                    className={cn(
                                        "hover:text-orange-accent transition-colors",
                                        isItemActive("/terminvereinbarung") && "text-orange-accent"
                                    )}
                                >
                                    Terminvereinbarung
                                </Text>
                            </Link>
                            <Link href="/impressum" className="block">
                                <Text
                                    variant="body"
                                    weight="light"
                                    className={cn(
                                        "hover:text-orange-accent transition-colors",
                                        isItemActive("/impressum") && "text-orange-accent"
                                    )}
                                >
                                    Impressum
                                </Text>
                            </Link>
                            <Link href="/datenschutz" className="block">
                                <Text
                                    variant="body"
                                    weight="light"
                                    className={cn(
                                        "hover:text-orange-accent transition-colors",
                                        isItemActive("/datenschutz") && "text-orange-accent"
                                    )}
                                >
                                    Datenschutz
                                </Text>
                            </Link>
                        </nav>
                    </div>

                    {/* Address Column */}
                    <div>
                        <Heading
                            level="h4"
                            weight="semibold"
                            className="font-playfair text-dark-teal mb-6 text-[24px] leading-[31px]"
                            suppressHydrationWarning
                        >
                            Anschrift
                        </Heading>
                        <address className="not-italic text-gray-700">
                            <Text variant="body" weight="light">
                                Systemica & Kolleg:innen,
                            </Text>
                            <Text variant="body" weight="light">
                                Münsterplatz 40,
                            </Text>
                            <Text variant="body" weight="light">
                                89073 Ulm
                            </Text>
                        </address>
                    </div>
                </div>

                {/* Copyright */}
                <Text
                    variant="body"
                    weight="light"
                    className="mx-6 text-center sm:mx-8 lg:mx-0 lg:px-4 xl:px-16 2xl:px-24"
                >
                    © 2025 Systemica & Kolleg:innen
                </Text>
            </div>
        </footer>
    );
}
