"use client";

import { useState } from "react";
import Link from "next/link";

import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@repo/ui-shadcn/sheet";
import { Button } from "@repo/ui-shadcn/button";
import { Card } from "@repo/ui-shadcn/card";
import { Separator } from "@repo/ui-shadcn/separator";
import { Calendar, ChevronLeft, ChevronRight, Phone, Mail } from "lucide-react";
import { cn } from "@repo/utils";

import { locationsData } from "@/config/location";
import { useIsMobile } from "@/hooks/use-mobile";

import { GlowingDot } from "../glowing-dot";

interface SheetContentsProps {
    selectedLocationId: string | null;
    setSelectedLocationId: (id: string | null) => void;
    handleBack: () => void;
    setIsOpen: (open: boolean) => void;
}

export default function LocationSheet() {
    const [isOpen, setIsOpen] = useState(false);
    const isMobile = useIsMobile();
    const [selectedLocationId, setSelectedLocationId] = useState<string | null>(null);

    const handleBack = () => {
        setSelectedLocationId(null);
    };

    return (
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
                <Button
                    variant={"ghost"}
                    size={"icon"}
                    className={
                        "bg-secondary hover:bg-secondary group fixed bottom-4 right-4 h-12 w-12 rounded-full shadow-lg hover:opacity-80"
                    }
                    aria-label={"Open locations and contact information"}
                >
                    <Phone className={"text-background relative z-10 h-5 w-5"} />

                    <GlowingDot />
                </Button>
            </SheetTrigger>
            {isMobile ? (
                <SheetContent className={"flex w-full flex-col bg-white p-0 shadow-lg md:hidden"}>
                    <SheetContents
                        selectedLocationId={selectedLocationId}
                        setSelectedLocationId={setSelectedLocationId}
                        handleBack={handleBack}
                        setIsOpen={setIsOpen}
                    />
                </SheetContent>
            ) : (
                <SheetContent side={"floating"} className={"flex-col bg-white p-0 shadow-lg"}>
                    <SheetContents
                        selectedLocationId={selectedLocationId}
                        setSelectedLocationId={setSelectedLocationId}
                        handleBack={handleBack}
                        setIsOpen={setIsOpen}
                    />
                </SheetContent>
            )}
        </Sheet>
    );
}

function SheetContents({ selectedLocationId, setSelectedLocationId, handleBack, setIsOpen }: SheetContentsProps) {
    const selectedLocation = selectedLocationId ? locationsData.find((loc) => loc.id === selectedLocationId) : null;

    return (
        <div className={"flex h-full flex-col"}>
            <SheetHeader className={"relative p-0 pb-0"}>
                <div className={"flex w-fit items-center justify-between"}>
                    {selectedLocationId && (
                        <>
                            <VisuallyHidden>
                                <SheetTitle>Standortdetails</SheetTitle>
                            </VisuallyHidden>
                            <Button
                                variant={"ghost"}
                                size={"icon"}
                                onClick={handleBack}
                                className={
                                    "bg-tertiary ml-6 mt-5 flex h-9 w-9 items-center justify-center rounded-full transition-colors duration-200"
                                }
                            >
                                <ChevronLeft className={"text-primary h-8 w-8"} />
                            </Button>
                        </>
                    )}
                    {!selectedLocationId && (
                        <SheetTitle
                            className={
                                "text-primary-text ml-6 mt-6 flex-grow text-center font-serif text-lg font-bold md:mt-5 md:text-2xl"
                            }
                        >
                            Unsere Standorte
                        </SheetTitle>
                    )}
                </div>
            </SheetHeader>

            <div className={"flex flex-1 flex-col overflow-hidden"}>
                <div
                    className={cn(
                        "flex h-full w-[200%] transition-transform duration-300 ease-in-out",
                        selectedLocationId ? "-translate-x-1/2" : "translate-x-0"
                    )}
                >
                    {/* Location List View */}
                    <div className={"flex h-full w-1/2 shrink-0 flex-col px-6 pb-6 pt-4"}>
                        <div className={"flex-1"}>
                            <div className={"text-primary grid space-y-2"}>
                                {locationsData.map((location) => {
                                    return (
                                        <button
                                            key={location.id}
                                            onClick={() => setSelectedLocationId(location.id)}
                                            className={
                                                "md:text-paragraph flex w-fit items-center font-medium transition-colors hover:opacity-70"
                                            }
                                        >
                                            {location.name}
                                            <ChevronRight width={20} height={20} />
                                        </button>
                                    );
                                })}
                            </div>

                            <Separator className={"mt-6 2xl:mt-8"} />

                            <div className={"mt-6 grid 2xl:mt-8"}>
                                <Link
                                    href={"/terminvereinbarung"}
                                    className={
                                        "md:text-paragraph text-primary flex w-fit items-center font-medium hover:opacity-70"
                                    }
                                >
                                    Kontaktaufnahme
                                    <ChevronRight width={20} height={20} />
                                </Link>
                                <p>
                                    Bitte kontaktieren Sie uns mittels der digitalen Terminvereinbarung oder rufen Sie
                                    uns an.
                                </p>
                                <Link
                                    href={"/terminvereinbarung"}
                                    className={"text-primary mt-4 flex items-center gap-2 hover:opacity-75"}
                                >
                                    <Calendar className={"h-5 w-5"} />
                                    <span className={"text-secondary md:text-md"}>Termin anfragen</span>
                                </Link>
                                <Link
                                    href={"mailto:kontakt@rotter-kollegen.de"}
                                    className={"text-primary mt-[6px] flex items-center gap-2 hover:opacity-75"}
                                >
                                    <Mail className={"h-5 w-5"} />
                                    <span className={"md:text-md text-secondary"}>kontakt@rotter-kollegen.de</span>
                                </Link>
                                <Link
                                    href={"tel:+49 73171886250"}
                                    className={"text-primary mt-[6px] flex items-center gap-2 hover:opacity-75"}
                                >
                                    <Phone className={"h-5 w-5"} />
                                    <span className={"md:text-paragraph text-secondary"}>+49 731 718 862 50</span>
                                </Link>
                            </div>
                        </div>

                        <Card className={"mt-auto rounded-2xl border-[#EF3A5733] bg-[#EF3A571A] p-6"}>
                            <h4 className={"font-medium text-[#EF3A57] opacity-80"}>Akute Notfälle und Krisen</h4>
                            <p className={"text-[#EF3A57] opacity-80"}>
                                In akuten psychischen Notfällen oder Krisen wenden Sie sich bitte an die bundesweite
                                Notfallnummer 112.
                            </p>
                        </Card>
                    </div>

                    {/* Location Detail View */}
                    <div className={"w-1/2 shrink-0 overflow-y-auto px-6 pb-5 pt-4"}>
                        {selectedLocation && (
                            <div className={"grid space-y-4"}>
                                <div className={"text-primary-text font-serif text-lg font-bold md:text-2xl"}>
                                    {selectedLocation?.name}
                                </div>
                                <div className={"md:text-paragraph text-secondary-text leading-relaxed"}>
                                    {selectedLocation.address.map((line, index) => (
                                        <p key={index}>{line}</p>
                                    ))}
                                </div>
                                <Link
                                    href={selectedLocation.navigationLink}
                                    target={"_blank"}
                                    rel={"noopener noreferrer"}
                                    className={
                                        "md:text-paragraph text-primary flex items-center justify-start font-medium hover:opacity-70"
                                    }
                                >
                                    Navigation
                                    <ChevronRight width={20} height={20} />
                                </Link>
                                <Link
                                    href={selectedLocation.locationLink}
                                    onClick={() => setIsOpen(false)}
                                    className={
                                        "md:text-paragraph text-primary flex items-center justify-start font-medium hover:opacity-70"
                                    }
                                >
                                    Zum Standort
                                    <ChevronRight width={20} height={20} />
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
