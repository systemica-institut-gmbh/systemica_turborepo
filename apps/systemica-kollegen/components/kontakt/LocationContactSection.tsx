import React from "react";
import { Heading, Text } from "@/components/ui/typography";
import { Phone, Mail } from "lucide-react";

export default function LocationContactSection() {
    return (
        <>
            <section
                className="relative px-6 pb-16 pt-12 md:pt-16 md:pb-24 lg:px-[calc(50vw-50%+6rem)] lg:pb-32"
                style={{
                    background: "linear-gradient(to bottom, hsl(180 38% 92%) 0%, hsl(180 38% 88%) 20%, hsl(180 38% 90%) 40%, hsl(180 38% 91%) 60%, hsl(180 38% 93%) 75%, hsl(180 38% 95%) 88%, white 100%)",
                    marginLeft: "calc(-50vw + 50%)",
                    marginRight: "calc(-50vw + 50%)",
                    width: "100vw",
                    boxShadow: "inset 0 8px 12px -8px rgba(0, 0, 0, 0.15)",
                }}
            >
                <Heading
                    level="h1"
                    className="text-primary-text font-[family-name:var(--font-playfair)] text-[54px] leading-[65px] mb-12 text-center lg:mb-16"
                >
                    Kontakt
                </Heading>

                {/* First Section - Standorte Info */}
                <div className="bg-white p-8 lg:p-10 mb-8">
                        <Text variant="subtitle" className="mb-6">
                            Standorte
                        </Text>

                        <div className="space-y-4">
                            <Heading
                                level="h2"
                                className="text-primary-text font-[family-name:var(--font-playfair)] text-[32px] leading-[42px]"
                            >
                                Loren ipsum dolor sit amet
                            </Heading>
                        </div>

                        <Text variant="body" className="mt-8">
                            Unsere Standorte sind zentral und sowohl sehr gut mit öffentlichen Verkehrsmitteln als
                            auch mit PKW erreichbar. Bei Anreise mit Ihrem eigenen Fahrzeug empfehlen wir Ihnen die
                            umliegenden Parkhäuser. Unsere Praxen sind modern ausgestattet und ruhig gelegen, um auf
                            Heilung und Regeneration zu fokussieren.
                        </Text>
                        <Text variant="body" className="mt-4">
                            Für die erste Kontaktaufnahme können Sie unser Kontaktformular benutzen oder uns
                            telefonisch kontaktieren. Alternativ können Sie uns auch eine E-Mail mit Ihrer
                            Kontaktanfrage schreiben. Die Terminvergabe erfolgt standortübergreifend – so erhalten
                            Sie zeitnah den passenden Termin an Ihrem Wunschstandort.
                        </Text>
                        <Text variant="body" className="mt-4">
                            Selbstverständlich bieten wir auf Wunsch auch die Möglichkeit zu Videosprechstunden an.
                        </Text>
                    </div>

                {/* Contact Information Section */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {/* Ulm Location */}
                            <div className="bg-white block p-8 lg:p-10">
                                <Heading
                                    level="h3"
                                    className="text-primary-text mb-4 font-[family-name:var(--font-playfair)] text-[28px] leading-[36px]"
                                >
                                    Ulm
                                </Heading>
                                <div className="font-[family-name:var(--font-poppins)]">
                                    <Text variant="body">Systemica & Kolleg:innen</Text>
                                    <Text variant="body">Münsterplatz 40</Text>
                                    <Text variant="body">89073 Ulm</Text>
                                </div>
                                <Text variant="body" className="mt-4 font-[family-name:var(--font-poppins)] flex items-center gap-2">
                                    <Phone className="w-4 h-4 text-orange-accent" />
                                    <a
                                        href="tel:+4973171886250"
                                        className="!text-orange-accent hover:opacity-70 transition-opacity"
                                    >
                                        0731 718 862 50
                                    </a>
                                </Text>
                                <Text variant="body" className="mt-2 font-[family-name:var(--font-poppins)] flex items-center gap-2">
                                    <Mail className="w-4 h-4 text-orange-accent" />
                                    <a
                                        href="mailto:kontakt.ul@systemica-kollegen.de"
                                        className="!text-orange-accent hover:opacity-70 transition-opacity"
                                    >
                                        Email schreiben
                                    </a>
                                </Text>
                            </div>

                            {/* Karlsruhe Location */}
                            <div className="bg-white block p-8 lg:p-10">
                                <Heading
                                    level="h3"
                                    className="text-primary-text mb-4 font-[family-name:var(--font-playfair)] text-[28px] leading-[36px]"
                                >
                                    Karlsruhe
                                </Heading>
                                <div className="font-[family-name:var(--font-poppins)]">
                                    <Text variant="body">Systemica & Kolleg:innen</Text>
                                    <Text variant="body">Ettlinger Straße 59</Text>
                                    <Text variant="body">76137 Karlsruhe</Text>
                                </div>
                                <Text variant="body" className="mt-4 font-[family-name:var(--font-poppins)] flex items-center gap-2">
                                    <Phone className="w-4 h-4 text-orange-accent" />
                                    <a
                                        href="tel:+4973171886250"
                                        className="!text-orange-accent hover:opacity-70 transition-opacity"
                                    >
                                        0731 718 862 50
                                    </a>
                                </Text>
                                <Text variant="body" className="mt-2 font-[family-name:var(--font-poppins)] flex items-center gap-2">
                                    <Mail className="w-4 h-4 text-orange-accent" />
                                    <a
                                        href="mailto:kontakt.ka@systemica-kollegen.de"
                                        className="!text-orange-accent hover:opacity-70 transition-opacity"
                                    >
                                        Email schreiben
                                    </a>
                                </Text>
                            </div>

                            {/* Stuttgart Location */}
                            <div className="bg-white block p-8 lg:p-10">
                                <Heading
                                    level="h3"
                                    className="text-primary-text mb-4 font-[family-name:var(--font-playfair)] text-[28px] leading-[36px]"
                                >
                                    Stuttgart
                                </Heading>
                                <div className="font-[family-name:var(--font-poppins)]">
                                    <Text variant="body">Systemica & Kolleg:innen</Text>
                                    <Text variant="body">Martin-Luther-Straße 22</Text>
                                    <Text variant="body">70372 Stuttgart</Text>
                                </div>
                                <Text variant="body" className="mt-4 font-[family-name:var(--font-poppins)] flex items-center gap-2">
                                    <Phone className="w-4 h-4 text-orange-accent" />
                                    <a
                                        href="tel:+4973171886250"
                                        className="!text-orange-accent hover:opacity-70 transition-opacity"
                                    >
                                        0731 718 862 50
                                    </a>
                                </Text>
                                <Text variant="body" className="mt-2 font-[family-name:var(--font-poppins)] flex items-center gap-2">
                                    <Mail className="w-4 h-4 text-orange-accent" />
                                    <a
                                        href="mailto:kontakt.s@systemica-kollegen.de"
                                        className="!text-orange-accent hover:opacity-70 transition-opacity"
                                    >
                                        Email schreiben
                                    </a>
                                </Text>
                            </div>

                    {/* Office Hours Box */}
                    <div className="bg-white p-8 text-center lg:p-10 lg:col-span-3">
                        <Text
                            variant="body"
                            className="font-[family-name:var(--font-poppins)] text-[18px] leading-[28px]"
                        >
                            Sprechzeiten: Montag – Freitag von 09 – 20 Uhr
                        </Text>
                    </div>
                </div>
            </section>
        </>
    );
}
