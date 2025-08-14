import React from "react";

interface ListItem {
    text: string;
    className?: string;
}

interface ListSectionProps {
    items: ListItem[];
    listType?: "disc" | "decimal" | "none";
    listClassName?: string;
    itemClassName?: string;
    spacing?: "tight" | "normal" | "loose";
}

export default function ListSection({
    items,
    listType = "disc",
    listClassName = "",
    itemClassName = "leading-1.6 text-left text-lg",
    spacing = "normal",
}: ListSectionProps) {
    const getSpacingClass = () => {
        switch (spacing) {
            case "tight":
                return "gap-y-0.5";
            case "loose":
                return "gap-y-2";
            default:
                return "gap-y-0.5";
        }
    };

    const getListTypeClass = () => {
        switch (listType) {
            case "decimal":
                return "list-decimal";
            case "none":
                return "list-none";
            default:
                return "list-disc";
        }
    };

    return (
        <ul className={`${getListTypeClass()} flex flex-col ${getSpacingClass()} pl-5 ${listClassName}`}>
            {items.map((item, index) => (
                <li key={index} className={`${itemClassName} ${item.className || ""}`}>
                    {item.text}
                </li>
            ))}
        </ul>
    );
}
