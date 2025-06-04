"use client";

import React from 'react';

interface OptionCardProps {
    title: string;
    icon: React.ReactNode;
    onClick: () => void;
    className?: string;
}

const OptionCard: React.FC<OptionCardProps> = ({
    title,
    icon,
    onClick,
    className = ""
}) => {
    return (
        <div
            className={className}
            style={{
                width: "100%",
                height: 72,
                fontSize: 16,
                lineHeight: 1.5,
                border: "1px solid #D6D8DC",
                background: "#FFFFFF",
                borderRadius: "12px",
                display: "flex",
                cursor: "pointer",
                alignItems: "center",
                paddingLeft: "16px",
                paddingRight: "16px",
                gap: "16px",
                wordWrap: "break-word",
            }}
            onClick={onClick}
        >
            <div
                style={{
                    background: "#EFF8F8",
                    width: 40,
                    height: 40,
                    borderRadius: "8px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    cursor: "pointer"
                }}
            >
                {icon}
            </div>
            <span className="icon-btn">
                {title}
            </span>
        </div>
    );
};

export default OptionCard; 