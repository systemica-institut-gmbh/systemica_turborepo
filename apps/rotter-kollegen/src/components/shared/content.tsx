import React from "react";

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
            {title && <h1 className={"text-2xl font-semibold md:w-1/2"}>{title}</h1>}
            <div className={"gap-20 md:columns-2"}>
                {content.map((item, index) => {
                    if (item.type === "text") {
                        return (
                            <p
                                className={`text-sm text-gray-700 md:text-base ${index < content.length - 1 && "mb-10"}`}
                                key={index}
                            >
                                {item.text}
                            </p>
                        );
                    } else if (item.type === "list" && item.listItems) {
                        return (
                            <ul key={index} className={"list-disc pl-6 text-sm text-gray-700 md:text-base"}>
                                {item.listItems.map((listItem, liIndex) => {
                                    const colonIndex = listItem.indexOf(":");
                                    if (colonIndex !== -1) {
                                        const boldPart = listItem.slice(0, colonIndex);
                                        const restPart = listItem.slice(colonIndex + 1);
                                        return (
                                            <li key={liIndex}>
                                                <span className={"font-semibold"}>{boldPart}:</span>
                                                {restPart}
                                            </li>
                                        );
                                    } else {
                                        return <li key={liIndex}>{listItem}</li>;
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
