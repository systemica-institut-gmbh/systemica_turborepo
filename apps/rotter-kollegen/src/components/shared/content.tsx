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
        <div className={"flex flex-col gap-6 md:gap-10"}>
            {title && (
                <Heading level="h2" className="md:w-1/2">
                    {title}
                </Heading>
            )}

            {/* Two-column layout with homepage typography */}
            <div className={"gap-6 md:columns-2 md:gap-20"}>
                {content.reduce((acc, item, index) => {
                    if (item.type === "text") {
                        // Check if next item is a list to handle as special case
                        const nextItem = content[index + 1];
                        const isBeforeList = nextItem && nextItem.type === "list";

                        if (isBeforeList) {
                            // Break out of columns and create custom layout for text + list
                            acc.push(
                                <div
                                    key={`content-block-${index}`}
                                    className="mb-4 md:mb-4"
                                    style={{ columnSpan: "all" }}
                                >
                                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-20">
                                        <Text as="p" variant="paragraph" className="text-secondary-text mb-4 md:mb-6">
                                            {item.text}
                                        </Text>
                                        <div></div> {/* Empty right column */}
                                    </div>

                                    {/* Render the list immediately after */}
                                    <div className="mb-4 grid grid-cols-1 gap-6 md:mb-4 md:grid-cols-2 md:gap-20">
                                        <ul className={"mb-0 list-disc space-y-2 pl-6"}>
                                            {nextItem.listItems
                                                .slice(0, Math.ceil(nextItem.listItems.length / 2))
                                                .map((listItem, liIndex) => {
                                                    const colonIndex = listItem.indexOf(":");
                                                    if (colonIndex !== -1) {
                                                        const boldPart = listItem.slice(0, colonIndex);
                                                        const restPart = listItem.slice(colonIndex + 1);
                                                        return (
                                                            <li key={`list-item-left-${index}-${liIndex}`}>
                                                                <Text
                                                                    as="span"
                                                                    variant="paragraph"
                                                                    className="text-secondary-text"
                                                                >
                                                                    <span className={"font-semibold"}>{boldPart}:</span>
                                                                    {restPart}
                                                                </Text>
                                                            </li>
                                                        );
                                                    } else {
                                                        return (
                                                            <li key={`list-item-left-${index}-${liIndex}`}>
                                                                <Text
                                                                    as="span"
                                                                    variant="paragraph"
                                                                    className="text-secondary-text"
                                                                >
                                                                    {listItem}
                                                                </Text>
                                                            </li>
                                                        );
                                                    }
                                                })}
                                        </ul>

                                        <ul className={"mb-0 list-disc space-y-2 pl-6"}>
                                            {nextItem.listItems
                                                .slice(Math.ceil(nextItem.listItems.length / 2))
                                                .map((listItem, liIndex) => {
                                                    const colonIndex = listItem.indexOf(":");
                                                    if (colonIndex !== -1) {
                                                        const boldPart = listItem.slice(0, colonIndex);
                                                        const restPart = listItem.slice(colonIndex + 1);
                                                        return (
                                                            <li key={`list-item-right-${index}-${liIndex}`}>
                                                                <Text
                                                                    as="span"
                                                                    variant="paragraph"
                                                                    className="text-secondary-text"
                                                                >
                                                                    <span className={"font-semibold"}>{boldPart}:</span>
                                                                    {restPart}
                                                                </Text>
                                                            </li>
                                                        );
                                                    } else {
                                                        return (
                                                            <li key={`list-item-right-${index}-${liIndex}`}>
                                                                <Text
                                                                    as="span"
                                                                    variant="paragraph"
                                                                    className="text-secondary-text"
                                                                >
                                                                    {listItem}
                                                                </Text>
                                                            </li>
                                                        );
                                                    }
                                                })}
                                        </ul>
                                    </div>
                                </div>
                            );
                            // Skip the next item (list) since we already rendered it
                            return acc;
                        } else {
                            acc.push(
                                <Text
                                    as="p"
                                    variant="paragraph"
                                    className={`text-secondary-text ${index < content.length - 1 && "mb-6 md:mb-10"}`}
                                    key={`text-${index}`}
                                >
                                    {item.text}
                                </Text>
                            );
                        }
                    } else if (item.type === "list" && item.listItems) {
                        // Check if previous item was text (already handled above)
                        const prevItem = content[index - 1];
                        const wasPreviousText = prevItem && prevItem.type === "text";

                        if (!wasPreviousText) {
                            acc.push(
                                <div
                                    key={`list-${index}`}
                                    className="mb-4 break-inside-avoid md:mb-4"
                                    style={{ columnSpan: "all" }}
                                >
                                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-20">
                                        <ul className={"mb-0 list-disc space-y-2 pl-6"}>
                                            {item.listItems
                                                .slice(0, Math.ceil(item.listItems.length / 2))
                                                .map((listItem, liIndex) => {
                                                    const colonIndex = listItem.indexOf(":");
                                                    if (colonIndex !== -1) {
                                                        const boldPart = listItem.slice(0, colonIndex);
                                                        const restPart = listItem.slice(colonIndex + 1);
                                                        return (
                                                            <li key={`standalone-list-left-${index}-${liIndex}`}>
                                                                <Text
                                                                    as="span"
                                                                    variant="paragraph"
                                                                    className="text-secondary-text"
                                                                >
                                                                    <span className={"font-semibold"}>{boldPart}:</span>
                                                                    {restPart}
                                                                </Text>
                                                            </li>
                                                        );
                                                    } else {
                                                        return (
                                                            <li key={`standalone-list-left-${index}-${liIndex}`}>
                                                                <Text
                                                                    as="span"
                                                                    variant="paragraph"
                                                                    className="text-secondary-text"
                                                                >
                                                                    {listItem}
                                                                </Text>
                                                            </li>
                                                        );
                                                    }
                                                })}
                                        </ul>

                                        <ul className={"mb-0 list-disc space-y-2 pl-6"}>
                                            {item.listItems
                                                .slice(Math.ceil(item.listItems.length / 2))
                                                .map((listItem, liIndex) => {
                                                    const colonIndex = listItem.indexOf(":");
                                                    if (colonIndex !== -1) {
                                                        const boldPart = listItem.slice(0, colonIndex);
                                                        const restPart = listItem.slice(colonIndex + 1);
                                                        return (
                                                            <li key={`standalone-list-right-${index}-${liIndex}`}>
                                                                <Text
                                                                    as="span"
                                                                    variant="paragraph"
                                                                    className="text-secondary-text"
                                                                >
                                                                    <span className={"font-semibold"}>{boldPart}:</span>
                                                                    {restPart}
                                                                </Text>
                                                            </li>
                                                        );
                                                    } else {
                                                        return (
                                                            <li key={`standalone-list-right-${index}-${liIndex}`}>
                                                                <Text
                                                                    as="span"
                                                                    variant="paragraph"
                                                                    className="text-secondary-text"
                                                                >
                                                                    {listItem}
                                                                </Text>
                                                            </li>
                                                        );
                                                    }
                                                })}
                                        </ul>
                                    </div>
                                </div>
                            );
                        }
                    }
                    return acc;
                }, [] as React.ReactNode[])}
            </div>
        </div>
    );
}
