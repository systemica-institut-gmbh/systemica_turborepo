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
    isFirstSection?: boolean;
}

export default function Content({ title, content, isFirstSection = false }: ContentProps) {
    return (
        <div className="flex flex-col gap-6 md:gap-10">
            {title && (
                <Heading level={isFirstSection ? "h1" : "h2"} className="max-w-2xl">
                    {title}
                </Heading>
            )}

            {/* Single column layout with narrower width */}
            <div className="max-w-2xl">
                {content.map((item, index) => {
                    if (item.type === "text") {
                        return (
                            <Text
                                as="p"
                                variant="body"
                                className={`text-secondary-text ${index < content.length - 1 ? "mb-6 md:mb-8" : ""}`}
                                key={`text-${index}`}
                            >
                                {item.text}
                            </Text>
                        );
                    } else if (item.type === "list" && item.listItems) {
                        return (
                            <div
                                key={`list-${index}`}
                                className={`${index < content.length - 1 ? "mb-6 md:mb-8" : ""}`}
                            >
                                <ul className="list-disc space-y-2 pl-6">
                                    {item.listItems.map((listItem, liIndex) => {
                                        const colonIndex = listItem.indexOf(":");
                                        if (colonIndex !== -1) {
                                            const boldPart = listItem.slice(0, colonIndex);
                                            const restPart = listItem.slice(colonIndex + 1);
                                            return (
                                                <li key={`list-item-${index}-${liIndex}`}>
                                                    <Text as="span" variant="body" className="text-secondary-text">
                                                        <span className="font-semibold">{boldPart}:</span>
                                                        {restPart}
                                                    </Text>
                                                </li>
                                            );
                                        } else {
                                            return (
                                                <li key={`list-item-${index}-${liIndex}`}>
                                                    <Text as="span" variant="body" className="text-secondary-text">
                                                        {listItem}
                                                    </Text>
                                                </li>
                                            );
                                        }
                                    })}
                                </ul>
                            </div>
                        );
                    }
                    return null;
                })}
            </div>
        </div>
    );
}
