import React from "react";

import Content from "@/components/shared/content";
import { Heading } from "@/components/ui/typography";
import PageImage from "@/components/ui/page-image";
import { services } from "@/config/services";

interface ContentItem {
    type: "text";
    text: string;
}

interface Section {
    title: string;
    content: ContentItem[];
}

export default function HaufigeFragen() {
    const serviceData = services["haufige-fragen"];
    const sections = serviceData.sections;
    return (
        <>
            <div className="grid w-full space-y-20 overflow-x-hidden md:space-y-32 md:px-24">
                <div className="grid grid-cols-1 overflow-x-hidden lg:grid-cols-3 lg:gap-0">
                    <div className="space-y-8 lg:col-span-2 lg:pr-8">
                        <Heading level="h1" className="mb-4 text-left">
                            Häufige Fragen
                        </Heading>
                        <div className="space-y-10">
                            {sections.map((section, idx) => (
                                <Content key={idx} title={section.title} content={section.content} />
                            ))}
                        </div>
                    </div>
                    <div className="lg:col-span-1">
                        <PageImage imageName="haufige-fragen" />
                    </div>
                </div>
            </div>
        </>
    );
}
