"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@repo/utils";
import { Heading, Text } from "./ui/typography";
import { Button } from "./ui/button";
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
            <div className="container pb-16 pt-16 lg:pb-20 lg:pt-20">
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
                            <div className="text-primary-text space-y-3">
                                <div className="flex items-center gap-2">
                                    <Phone className="!text-orange-accent h-4 w-4 flex-shrink-0" />
                                    <Text variant="body" weight="light" className="!text-orange-accent">
                                        0731 718 862 50
                                    </Text>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Mail className="!text-orange-accent h-4 w-4 flex-shrink-0" />
                                    <Text variant="body" weight="light" className="!text-orange-accent">
                                        kontakt@systemica-kollegen.de
                                    </Text>
                                </div>
                                <Text variant="body" weight="light" suppressHydrationWarning>
                                    Sie erreichen uns Montag bis Freitag von 09 – 20 Uhr
                                </Text>
                            </div>
                            <Button
                                onClick={() => router.push("/kontakt#terminvereinbarung")}
                                variant="coral"
                                size="md"
                                fullWidth
                            >
                                Erstgespräch vereinbaren
                            </Button>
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
                        <nav className="space-y-3 lg:space-y-5">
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
                        <div className="text-primary-text space-y-6">
                            <address className="space-y-1 not-italic">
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

                            <address className="space-y-1 not-italic">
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

                            <address className="space-y-1 not-italic">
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
