import Link from "next/link";

import { ChevronRight } from "lucide-react";
import { Button } from "@repo/ui-shadcn/button";
import { Input } from "@repo/ui-shadcn/input";
import { Label } from "@repo/ui-shadcn/label";
import { Textarea } from "@repo/ui-shadcn/text-area";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@repo/ui-shadcn/accordion";
import { RadioGroup, RadioGroupItem } from "@repo/ui-shadcn/radio-group";

import { locationsData } from "@/config/location";

export default function KontaktPage() {
    return (
        <div className={"mt-24 md:mt-40 md:px-24"}>
            {/* Header */}

            <div className={"space-y-10"}>
                {/* Main Heading */}
                <h1
                    className={
                        "text-primary-text font-serif text-xl font-bold leading-tight tracking-tight md:text-2xl lg:text-3xl"
                    }
                >
                    Kontakt
                </h1>
                <div className={"grid gap-16 lg:grid-cols-2"}>
                    {/* Left Column - Contact Form */}
                    <div className={"space-y-8"}>
                        <form className={"space-y-8"}>
                            <p className={"text-secondary-text text-paragraph"}>
                                Für die Kontaktaufnahme benötigen wir folgende Angaben von Ihnen. Wir melden uns zeitnah
                                bei Ihnen zurück.
                            </p>
                            <div>
                                <Label
                                    htmlFor={"betreff"}
                                    className={"text-secondary-text mb-3 block text-sm font-medium tracking-wide"}
                                >
                                    BETREFF *
                                </Label>
                                <Input
                                    id={"betreff"}
                                    placeholder={"Betreff eingeben"}
                                    className={
                                        "text-md rounded-none border-0 border-b border-gray-300 bg-transparent px-0 py-3 focus:ring-0"
                                    }
                                />
                            </div>

                            <div>
                                <Label
                                    htmlFor={"mitteilung"}
                                    className={
                                        "text-secondary-text mb-3 block text-sm font-medium uppercase tracking-wide"
                                    }
                                >
                                    IHRE MITTEILUNG *
                                </Label>
                                <Textarea
                                    id={"mitteilung"}
                                    placeholder={"Wie können wir Ihnen helfen?"}
                                    className={
                                        "border-border text-md min-h-[120px] resize-none rounded-none border-0 border-b bg-transparent px-0 py-3 focus:ring-0"
                                    }
                                />
                            </div>

                            <div>
                                <Label
                                    className={
                                        "text-secondary-text mb-4 block text-sm font-medium uppercase tracking-wide"
                                    }
                                >
                                    ANREDE *
                                </Label>
                                <RadioGroup className={"space-y-3"}>
                                    {/* Herr Option */}
                                    <div className={"flex items-center space-x-3"}>
                                        <RadioGroupItem value={"Herr"} id={"herr"} />
                                        <Label htmlFor={"herr"} className={"text-md text-secondary-text"}>
                                            Herr
                                        </Label>
                                    </div>

                                    {/* Frau Option */}
                                    <div className={"flex items-center space-x-3"}>
                                        <RadioGroupItem value={"Frau"} id={"frau"} />
                                        <Label htmlFor={"frau"} className={"text-md text-secondary-text"}>
                                            Frau
                                        </Label>
                                    </div>

                                    {/* Andere Option */}
                                    <div className={"flex items-center space-x-3"}>
                                        <RadioGroupItem value={"Andere"} id={"andere"} />
                                        <Label htmlFor={"andere"} className={"text-md text-secondary-text"}>
                                            Andere
                                        </Label>
                                    </div>
                                </RadioGroup>
                            </div>

                            <div>
                                <Label
                                    htmlFor={"vorname"}
                                    className={
                                        "text-secondary-text mb-3 block text-sm font-medium uppercase tracking-wide"
                                    }
                                >
                                    VORNAME *
                                </Label>
                                <Input
                                    id={"vorname"}
                                    placeholder={"Ihr Vorname"}
                                    className={
                                        "text-md rounded-none border-0 border-b border-gray-300 bg-transparent px-0 py-3 focus:border-gray-600 focus:ring-0"
                                    }
                                />
                            </div>

                            <div>
                                <Label
                                    htmlFor={"nachname"}
                                    className={
                                        "text-secondary-text mb-3 block text-sm font-medium uppercase tracking-wide"
                                    }
                                >
                                    NACHNAME *
                                </Label>
                                <Input
                                    id={"nachname"}
                                    placeholder={"Ihr Nachname"}
                                    className={
                                        "text-md text-secondary-text rounded-none border-0 border-b border-gray-300 bg-transparent px-0 py-3 focus:border-gray-600 focus:ring-0"
                                    }
                                />
                            </div>

                            <div>
                                <Label
                                    htmlFor={"telefon"}
                                    className={
                                        "text-secondary-text mb-3 block text-sm font-medium uppercase tracking-wide"
                                    }
                                >
                                    TELEFON *
                                </Label>
                                <Input
                                    id={"telefon"}
                                    type={"tel"}
                                    placeholder={"Ihre Telefonnummer"}
                                    className={
                                        "text-md rounded-none border-0 border-b border-gray-300 bg-transparent px-0 py-3 focus:border-gray-600 focus:ring-0"
                                    }
                                />
                            </div>

                            <div>
                                <Label
                                    htmlFor={"email"}
                                    className={
                                        "text-secondary-text mb-3 block text-sm font-medium uppercase tracking-wide"
                                    }
                                >
                                    E-MAIL *
                                </Label>
                                <Input
                                    id={"email"}
                                    type={"email"}
                                    placeholder={"Ihre E-Mail-Adresse"}
                                    className={
                                        "text-md rounded-none border-0 border-b border-gray-300 bg-transparent px-0 py-3 focus:border-gray-600 focus:ring-0"
                                    }
                                />
                            </div>

                            <div>
                                <Label
                                    htmlFor={"leistung"}
                                    className={
                                        "text-secondary-text mb-3 block text-sm font-medium uppercase tracking-wide"
                                    }
                                >
                                    GEWÜNSCHTE LEISTUNG *
                                </Label>
                                <Input
                                    id={"leistung"}
                                    placeholder={
                                        "Leistung (Psychotherapie, Beratung, Coaching, ADHS Diagnostik, Sonstiges)"
                                    }
                                    className={
                                        "text-md rounded-none border-0 border-b border-gray-300 bg-transparent px-0 py-3 focus:border-gray-600 focus:ring-0"
                                    }
                                />
                            </div>

                            <div>
                                <Label
                                    htmlFor={"standort"}
                                    className={
                                        "text-secondary-text mb-3 block text-sm font-medium uppercase tracking-wide"
                                    }
                                >
                                    STANDORT *
                                </Label>
                                <Input
                                    id={"standort"}
                                    placeholder={"Ihr Standort"}
                                    className={
                                        "text-md rounded-none border-0 border-b border-gray-300 bg-transparent px-0 py-3 focus:border-gray-600 focus:ring-0"
                                    }
                                />
                            </div>

                            <div>
                                <Label
                                    htmlFor={"ihreNachrichtAnUns"}
                                    className={
                                        "text-secondary-text mb-3 block text-sm font-medium uppercase tracking-wide"
                                    }
                                >
                                    Ihre Nachricht an uns
                                </Label>
                                <Textarea
                                    id={"ihreNachrichtAnUns"}
                                    placeholder={"Ihre Nachricht an uns"}
                                    className={
                                        "text-md min-h-[120px] resize-none rounded-none border-0 border-b border-gray-300 bg-transparent px-0 py-3 focus:border-gray-600 focus:ring-0"
                                    }
                                />
                            </div>

                            <div className={"pt-8"}>
                                <Button type={"submit"} className={""}>
                                    NACHRICHT SENDEN
                                </Button>
                            </div>
                        </form>
                    </div>

                    {/* Right Column - Locations */}
                    <div className={""}>
                        <h2 className={"text-primary-text mb-2 font-serif text-2xl font-bold"}>Unsere Standorte</h2>
                        <Accordion type={"single"} collapsible className={"w-full"}>
                            {locationsData.map((location) => (
                                <AccordionItem
                                    key={location.name}
                                    value={location.name}
                                    className={"border-border border-b"}
                                >
                                    <AccordionTrigger className={"hover:no-underline"}>
                                        <span className={"text-secondary-text text-paragraph"}>{location.name}</span>
                                    </AccordionTrigger>
                                    <AccordionContent className={"text-secondary-text text-md space-y-4 pb-6"}>
                                        <div className={"flex gap-8"}>
                                            <div className={"flex flex-col justify-between"}>
                                                <div>
                                                    {location.address.map((addres, index) => (
                                                        <p key={index} className={"items-center justify-start"}>
                                                            {addres}
                                                        </p>
                                                    ))}
                                                </div>

                                                <Link
                                                    href={location.navigationLink}
                                                    target={"_blank"}
                                                    rel={"noopener noreferrer"}
                                                    className={
                                                        "md:text-paragraph text-primary flex items-center justify-start font-medium hover:opacity-70"
                                                    }
                                                >
                                                    Navigation
                                                    <ChevronRight width={20} height={20} />
                                                </Link>
                                            </div>
                                            <div className={"flex flex-col justify-between"}>
                                                <div className={"flex flex-col"}>
                                                    <a
                                                        href={"mailto:kontakt@psydot.de"}
                                                        className={"text-secondary-text hover:opacity-80"}
                                                    >
                                                        kontakt@psydot.de
                                                    </a>
                                                    <a
                                                        href={"tel:073171886250"}
                                                        className={"text-secondary-text hover:opacity-80"}
                                                    >
                                                        0731 718 862 50
                                                    </a>
                                                </div>

                                                <Link
                                                    href={"/unser-team"}
                                                    rel={"noopener noreferrer"}
                                                    className={
                                                        "md:text-paragraph text-primary flex items-center justify-start font-medium hover:opacity-70"
                                                    }
                                                >
                                                    Team
                                                    <ChevronRight width={20} height={20} />
                                                </Link>
                                            </div>
                                        </div>
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    </div>
                </div>
            </div>
        </div>
    );
}
