import React from "react";
import { Heading, Text } from "@/components/ui/typography";

interface ContentItem {
    type: string;
    text?: string;
    listItems?: string[];
    listType?: string;
}

interface ContentProps {
    title?: string;
    content: ContentItem[];
}

export default function Content({ title, content }: ContentProps) {
    return (
        <div className={"flex flex-col gap-10"}>
            {title && (
                <Heading level="h2" className="md:w-1/2">
                    {title}
                </Heading>
            )}

            {/* Two-column layout with homepage typography */}
            <div className={"gap-20 md:columns-2"}>
                {content.map((item, index) => {
                    if (item.type === "text") {
                        return (
                            <Text
                                as="p"
                                variant="paragraph"
                                className={`text-secondary-text ${index < content.length - 1 && "mb-10"}`}
                                key={index}
                            >
                                {item.text}
                            </Text>
                        );
                    } else if (item.type === "list" && item.listItems) {
                        return (
                            <ul key={index} className={"list-disc space-y-2 pl-6"}>
                                {item.listItems.map((listItem, liIndex) => {
                                    const colonIndex = listItem.indexOf(":");
                                    if (colonIndex !== -1) {
                                        const boldPart = listItem.slice(0, colonIndex);
                                        const restPart = listItem.slice(colonIndex + 1);
                                        return (
                                            <li key={liIndex}>
                                                <Text as="span" variant="paragraph" className="text-secondary-text">
                                                    <span className={"font-semibold"}>{boldPart}:</span>
                                                    {restPart}
                                                </Text>
                                            </li>
                                        );
                                    } else {
                                        return (
                                            <li key={liIndex}>
                                                <Text as="span" variant="paragraph" className="text-secondary-text">
                                                    {listItem}
                                                </Text>
                                            </li>
                                        );
                                    }
                                })}
                            </ul>
                        );
                    } else {
                        return null;
                    }
                })}
            </div>
        </div>
    );
}
