import Link from "next/link";

import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@repo/ui-shadcn/accordion";
import { ChevronRight } from "lucide-react";

import { locationsData } from "@/config/location";

function LocationAccordion() {
    return (
        <div>
            <h2 className={"text-primary-text mb-2 font-serif text-2xl font-bold"}>Unsere Standorte</h2>
            <Accordion type={"single"} collapsible className={"w-full"}>
                {locationsData.map((location) => (
                    <AccordionItem key={location.name} value={location.name} className={"border-border border-b"}>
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
                                            href={"mailto:kontakt@rotter-kollegen.de"}
                                            className={"text-secondary-text hover:opacity-80"}
                                        >
                                            kontakt@rotter-kollegen.de
                                        </a>
                                        <a href={"tel:073171886250"} className={"text-secondary-text hover:opacity-80"}>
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
    );
}

export { LocationAccordion };
