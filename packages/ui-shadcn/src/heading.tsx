import React, { ReactNode } from "react";

interface HeadingProps {
    level: 1 | 2 | 3 | 4 | 5 | 6;
    children: ReactNode;
    className?: string;
    align?: "left" | "center" | "right";
    size?: "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "4xl";
}

const Heading = ({ level, children, className = "", align = "left", size = "md" }: HeadingProps) => {
    const baseClasses = "font-bold text-heading-text";

    const sizeClasses = {
        sm: "text-lg leading-6",
        md: "text-xl leading-7",
        lg: "text-2xl leading-8",
        xl: "text-3xl leading-9",
        "2xl": "text-4xl leading-10",
        "3xl": "text-5xl leading-12",
        "4xl": "text-6xl leading-14",
    };

    const alignClasses = {
        left: "text-left",
        center: "text-center",
        right: "text-right",
    };

    const combinedClasses = `${baseClasses} ${sizeClasses[size]} ${alignClasses[align]} ${className}`.trim();

    const Component = `h${level}` as keyof React.JSX.IntrinsicElements;

    return React.createElement(Component, { className: combinedClasses }, children);
};

export default Heading;
