"use client";

import { useState } from "react";
import Link from "next/link";

import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@repo/ui-shadcn/sheet";
import { Button } from "@repo/ui-shadcn/button";
import { Card } from "@repo/ui-shadcn/card";
import { Separator } from "@repo/ui-shadcn/separator";
import { Calendar, ChevronLeft, ChevronRight, Phone } from "lucide-react";
import { cn } from "@repo/utils";

import { locationsData } from "@/config/location";
import { metropolisMedium } from "@/fonts/metropolis";

export default function LocationSheet() {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedLocationId, setSelectedLocationId] = useState<string | null>(null);

    const selectedLocation = selectedLocationId ? locationsData.find((loc) => loc.id === selectedLocationId) : null;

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
                        "bg-primary-foreground group fixed bottom-4 right-4 h-9 w-9 rounded-full shadow-lg hover:bg-teal-700"
                    }
                    aria-label={"Open locations and contact information"}
                >
                    <Phone className={"text-background relative z-10 h-4 w-4"} />
                    {/* Glowing dot */}
                    <span
                        className={
                            "border-background absolute right-[1px] top-0 z-0 h-3 w-3 rounded-full border-[2.5px] bg-pink-500"
                        }
                    />

                    <span className={"absolute right-[1px] top-0 z-0 h-3 w-3 animate-ping rounded-full bg-pink-500"} />
                </Button>
            </SheetTrigger>
            <SheetContent side={"floating"} className={"flex flex-col bg-white shadow-lg"}>
                <SheetHeader className={"relative p-0 pb-0"}>
                    <div className={"flex w-fit items-center justify-between"}>
                        {selectedLocationId && (
                            <Button
                                variant={"ghost"}
                                size={"icon"}
                                onClick={handleBack}
                                className={
                                    "ml-5 mt-5 flex h-9 w-9 items-center justify-center rounded-full bg-[#F4F5F5] transition-colors duration-200 hover:bg-[#E6E8E8]"
                                }
                            >
                                <ChevronLeft className={"h-[14.4px] w-[14.4px] text-[#005859]"} />
                            </Button>
                        )}
                        {!selectedLocationId && (
                            <SheetTitle
                                className={cn(
                                    "ml-5 mt-5 flex-grow text-center text-xl font-semibold text-[#363F4A]",
                                    metropolisMedium.className
                                )}
                            >
                                Unsere Standorte
                            </SheetTitle>
                        )}
                    </div>
                </SheetHeader>

                <div className={"relative flex-1 overflow-hidden"}>
                    {/* Container for both views with sliding animation */}
                    <div
                        className={cn(
                            "flex h-full w-[200%] transition-transform duration-300 ease-in-out",
                            selectedLocationId ? "-translate-x-1/2" : "translate-x-0"
                        )}
                    >
                        {/* Location List View */}
                        <div className={"w-1/2 shrink-0 overflow-y-auto px-5 pb-5"}>
                            <div className={"grid text-[#005859]"}>
                                {locationsData.map((location) => (
                                    <UnderlineLink key={location.id}>
                                        <button
                                            onClick={() => setSelectedLocationId(location.id)}
                                            className={
                                                "text-paragraph hover:text-primary flex items-center py-2 font-medium transition-colors"
                                            }
                                        >
                                            {location.name}
                                            <ChevronRight />
                                        </button>
                                    </UnderlineLink>
                                ))}
                            </div>

                            <Separator className={"mt-6 2xl:mt-8"} />

                            <div className={"mt-6 grid space-y-2 2xl:mt-8"}>
                                <h3 className={"text-paragraph font-medium text-[#363F4A]"}>Kontaktaufnahme</h3>
                                <p className={"text-paragraph text-[#6F7680]"}>
                                    Bitte kontaktieren Sie uns telefonisch oder mittels unseres Kontaktformulars.
                                </p>
                                <Link
                                    href={"tel:+4900000000"}
                                    className={"flex items-center gap-2 text-[#1E9091] hover:underline"}
                                >
                                    <Phone className={"h-5 w-5"} />
                                    <UnderlineLink>
                                        <span className={"text-paragraph text-[#1E9091]"}>+49 0000 0000</span>
                                    </UnderlineLink>
                                </Link>
                                <Link
                                    href={"tel:+4900000000"}
                                    className={"flex items-center gap-2 text-[#1E9091] hover:underline"}
                                >
                                    <Calendar className={"h-5 w-5"} />
                                    <UnderlineLink>
                                        <span className={"text-paragraph text-[#1E9091]"}>Termin anfragen</span>
                                    </UnderlineLink>
                                </Link>
                            </div>

                            <Card className={"mt-6 border-[#EF3A5733] bg-[#EF3A571A] p-6 2xl:mt-24"}>
                                <h4 className={"mb-1 font-medium text-[#EF3A57] opacity-80 2xl:mb-2"}>
                                    Akute Notfälle und Krisen
                                </h4>
                                <p className={"text-[#EF3A57] opacity-80"}>
                                    In akuten psychischen Notfällen oder Krisen wenden Sie sich bitte an die bundesweite
                                    Notfallnummer 112.
                                </p>
                            </Card>
                        </div>

                        {/* Location Detail View */}
                        <div className={"w-1/2 shrink-0 overflow-y-auto px-5 pb-5"}>
                            {selectedLocation && (
                                <div className={"grid space-y-4"}>
                                    <div
                                        className={cn("text-secondary text-2xl font-bold", metropolisMedium.className)}
                                    >
                                        {selectedLocation?.name}
                                    </div>
                                    <div className={"text-paragraph leading-relaxed text-[#6F7680]"}>
                                        {selectedLocation.address.map((line, index) => (
                                            <p key={index}>{line}</p>
                                        ))}
                                    </div>
                                    <Link
                                        href={selectedLocation.navigationLink}
                                        target={"_blank"}
                                        rel={"noopener noreferrer"}
                                        className={
                                            "text-paragraph flex items-center justify-start font-medium text-[#005859]"
                                        }
                                    >
                                        <UnderlineLink>Navigation</UnderlineLink>

                                        <ChevronRight />
                                    </Link>
                                    <Link
                                        href={selectedLocation.locationLink}
                                        className={
                                            "text-paragraph flex items-center justify-start font-medium text-[#005859]"
                                        }
                                    >
                                        <UnderlineLink>Zum Standort</UnderlineLink>
                                        <ChevronRight />
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </SheetContent>
        </Sheet>
    );
}

const UnderlineLink = ({ children }: { children: React.ReactNode }) => (
    <span className={"group relative"}>
        <div className={"relative inline-block"}>
            {children}
            <span
                className={
                    "absolute bottom-[1px] left-0 h-[1px] w-0 bg-current transition-all duration-300 group-hover:w-full"
                }
            />
        </div>
    </span>
);
