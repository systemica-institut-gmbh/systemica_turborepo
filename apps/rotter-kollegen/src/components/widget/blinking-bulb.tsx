"use client";

import React from "react";

interface IconPosition {
    left: string | number;
    top: string | number;
}

interface BlinkingBulbProps {
    iconPosition: IconPosition;
    className?: string;
    color?: string; // Add color prop for customization
}

const BlinkingBulb: React.FC<BlinkingBulbProps> = ({
    iconPosition,
    className = "",
    color = "var(--blinking-bulb)", // Default to your CSS variable
}) => {
    return (
        <div className={`relative inline-flex ${className}`} style={{ width: "15px", height: "15px" }}>
            <span
                className="absolute h-2.5 w-2.5 rounded-full"
                style={{
                    left: typeof iconPosition.left === "number" ? `${iconPosition.left}px` : iconPosition.left,
                    top: typeof iconPosition.top === "number" ? `${iconPosition.top}px` : iconPosition.top,
                    transform: "translate(-50%, -50%)",
                    backgroundColor: color,
                    animation: "fadeInOut 1.5s ease-in-out infinite",
                }}
            />
        </div>
    );
};

export { BlinkingBulb };
