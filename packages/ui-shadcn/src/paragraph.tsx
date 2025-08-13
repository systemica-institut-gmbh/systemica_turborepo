import React, { ReactNode } from "react";

interface ParagraphProps {
    children: ReactNode;
    className?: string;
    align?: "left" | "center" | "right";
}

const Paragraph = ({ children, className = "", align = "left" }: ParagraphProps) => {
    const baseClasses = "text-left text-lg leading-[24px]";

    const alignClasses = {
        left: "text-left",
        center: "text-center",
        right: "text-right",
    };

    const combinedClasses = `${baseClasses} ${alignClasses[align]} ${className}`.trim();

    return <p className={combinedClasses}>{children}</p>;
};

export default Paragraph;
