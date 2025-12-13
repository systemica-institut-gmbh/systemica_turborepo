"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@repo/utils";
import { Heading, Text } from "./ui/typography";
import { Phone, Mail } from "lucide-react";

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
                {/* Logo at the top */}
                <div className="mb-12 lg:mb-16 lg:px-4 xl:px-16 2xl:px-24">
                    <Image
                        src="/logo/systemica-white.svg"
                        alt="Systemica Logo"
                        width={200}
                        height={60}
                        className="h-12 w-auto"
                    />
                </div>

                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-12 lg:px-4 xl:px-16 2xl:px-24">
                    {/* Contact Column */}
                    <div>
                        <div className="space-y-6">
                            <Heading
                                level="h4"
                                weight="semibold"
                                className="font-playfair text-primary-text text-[24px] leading-[31px]"
                                suppressHydrationWarning
                            >
                                Kontakt
                            </Heading>
                            <div className="space-y-3 text-primary-text">
                                <div className="flex items-center gap-2">
                                    <Phone className="h-4 w-4 flex-shrink-0 !text-orange-accent" />
                                    <Text variant="body" weight="light" className="!text-orange-accent">
                                        +49 (0)391 59778118
                                    </Text>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Mail className="h-4 w-4 flex-shrink-0 !text-orange-accent" />
                                    <Text variant="body" weight="light" className="!text-orange-accent">
                                        info@die-ambulanz-magdeburg.de
                                    </Text>
                                </div>
                                <Text variant="body" weight="light">
                                    Monday-Tuesday 9am - 12pm
                                </Text>
                            </div>
                            <button
                                onClick={() => router.push("/kontakt#terminvereinbarung")}
                                className="font-poppins bg-coral hover:bg-coral-dark w-full px-8 py-2 font-light leading-[24px] text-white transition-colors"
                            >
                                <Text variant="body" weight="light" className="text-white">
                                    Erstgespräch vereinbaren
                                </Text>
                            </button>
                        </div>
                    </div>

                    {/* Overview Column */}
                    <div>
                        <Heading
                            level="h4"
                            weight="semibold"
                            className="font-playfair text-primary-text mb-6 text-[24px] leading-[31px]"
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
                            {/* <Link href="/terminvereinbarung" className="block">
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
                            </Link> */}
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
                            className="font-playfair text-primary-text mb-6 text-[24px] leading-[31px]"
                            suppressHydrationWarning
                        >
                            Anschrift
                        </Heading>
                        <div className="space-y-6 text-primary-text">
                            <address className="not-italic space-y-1">
                                <Text variant="body" weight="light" className="leading-relaxed">
                                    Systemica & Kolleg:innen,
                                </Text>
                                <Text variant="body" weight="light" className="leading-relaxed">
                                    Münsterplatz 40,
                                </Text>
                                <Text variant="body" weight="light" className="leading-relaxed">
                                    89073 Ulm
                                </Text>
                            </address>

                            <address className="not-italic space-y-1">
                                <Text variant="body" weight="light" className="leading-relaxed">
                                    Systemica & Kolleg:innen,
                                </Text>
                                <Text variant="body" weight="light" className="leading-relaxed">
                                    Ettlinger Straße 59,
                                </Text>
                                <Text variant="body" weight="light" className="leading-relaxed">
                                    76137 Karlsruhe
                                </Text>
                            </address>

                            <address className="not-italic space-y-1">
                                <Text variant="body" weight="light" className="leading-relaxed">
                                    Systemica & Kolleg:innen,
                                </Text>
                                <Text variant="body" weight="light" className="leading-relaxed">
                                    Martin-Luther-Straße 22,
                                </Text>
                                <Text variant="body" weight="light" className="leading-relaxed">
                                    70372 Stuttgart
                                </Text>
                            </address>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
