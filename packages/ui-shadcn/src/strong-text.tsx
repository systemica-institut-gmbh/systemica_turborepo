import React, { ReactNode } from "react";

interface StrongTextProps {
    children: ReactNode;
    className?: string;
    align?: "left" | "center" | "right";
}

const StrongText = ({ children, className = "", align = "left" }: StrongTextProps) => {
    const baseClasses = "font-bold";

    const alignClasses = {
        left: "text-left",
        center: "text-center",
        right: "text-right",
    };

    const combinedClasses = `${baseClasses} ${alignClasses[align]} ${className}`.trim();

    return <p className={combinedClasses}>{children}</p>;
};

export default StrongText;
