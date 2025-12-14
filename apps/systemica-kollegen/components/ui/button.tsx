"use client";

import * as React from "react";
import { cn } from "@repo/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "coral" | "ghost" | "outline";
    size?: "sm" | "md" | "lg";
    fullWidth?: boolean;
}

export function Button({
    className,
    variant = "primary",
    size = "md",
    fullWidth = false,
    children,
    ref,
    ...props
}: ButtonProps & { ref?: React.Ref<HTMLButtonElement> }) {
    const baseStyles =
        "font-[family-name:var(--font-poppins)] font-normal uppercase tracking-wide transition-colors disabled:cursor-not-allowed disabled:opacity-50";

    const variantStyles = {
        primary: "bg-[hsl(var(--primary))] text-white hover:bg-[hsl(var(--secondary))]",
        coral: "bg-coral text-white hover:bg-coral-dark",
        ghost: "bg-transparent text-primary-text hover:bg-accent",
        outline: "bg-transparent border-2 border-current text-primary-text hover:bg-accent",
    };

    // All sizes use the same padding/spacing as hero section button
    const sizeStyles = {
        sm: "px-3 py-1.5 text-lg md:px-4 md:py-2",
        md: "px-3 py-1.5 text-lg md:px-4 md:py-2",
        lg: "px-3 py-1.5 text-lg md:px-4 md:py-2",
    };

    const widthStyles = fullWidth ? "w-full" : "w-fit";

    const combinedClassName = cn(
        baseStyles,
        variantStyles[variant],
        sizeStyles[size],
        widthStyles,
        className
    );

    return (
        <button ref={ref} className={combinedClassName} {...props}>
            {children}
        </button>
    );
}
