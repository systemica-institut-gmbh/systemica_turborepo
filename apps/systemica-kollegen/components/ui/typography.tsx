import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@repo/utils";

// Heading component variants
const headingVariants = cva("text-primary-text tracking-tight", {
    variants: {
        level: {
            h1: "text-[32px] leading-[42px] lg:text-[54px] lg:leading-[65px] font-medium font-[family-name:var(--font-playfair)]",
            h2: "text-lg md:text-xl lg:text-2xl leading-tight font-bold font-[family-name:var(--font-playfair)]",
            h3: "text-md md:text-lg lg:text-[32px] lg:leading-[42px] leading-tight font-semibold font-[family-name:var(--font-playfair)]",
            h4: "text-base md:text-lg leading-tight font-bold font-[family-name:var(--font-playfair)]",
            h5: "text-sm md:text-base leading-tight font-bold font-[family-name:var(--font-playfair)]",
            h6: "text-sm leading-tight font-bold font-[family-name:var(--font-playfair)]",
        },
        weight: {
            normal: "font-normal",
            medium: "font-medium",
            semibold: "font-semibold",
            bold: "font-bold",
        },
    },
    defaultVariants: {
        level: "h2",
        weight: "bold",
    },
});

// Text component variants
const textVariants = cva("", {
    variants: {
        variant: {
            body: "text-[16px] leading-[24px] text-secondary-text font-light",
            caption: "text-sm text-secondary-text leading-normal",
            small: "text-xs text-secondary-text leading-normal",
            lead: "text-lg text-secondary-text leading-relaxed",
            muted: "text-sm text-muted-foreground leading-normal",
            paragraph: "text-paragraph text-primary-text leading-relaxed font-light",
            medium: "text-[16px] leading-[24px] text-primary-text",
            subtitle:
                "text-[10px] leading-[10px] md:text-[14px] md:leading-[14px] text-orange-accent font-[family-name:var(--font-poppins)] font-light uppercase tracking-[0.35em]",
            accent: "text-[10px] leading-[10px] md:text-[14px] md:leading-[14px] text-orange-accent font-[family-name:var(--font-poppins)] font-light uppercase tracking-[0.35em]",
            primary: "text-[16px] leading-[24px] text-primary",
        },
        weight: {
            light: "font-light",
            normal: "font-normal",
            medium: "font-medium",
            semibold: "font-semibold",
            bold: "font-bold",
        },
    },
    defaultVariants: {
        variant: "body",
        weight: "light",
    },
});

// Heading Component
interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement>, VariantProps<typeof headingVariants> {
    as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
    level?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
}

const Heading = React.forwardRef<HTMLHeadingElement, HeadingProps>(
    ({ className, level, weight, as, children, ...props }, ref) => {
        const Component = (as || level || "h2") as React.ElementType;

        return (
            <Component ref={ref} className={cn(headingVariants({ level, weight, className }))} {...props}>
                {children}
            </Component>
        );
    }
);
Heading.displayName = "Heading";

// Text Component
interface TextProps extends React.HTMLAttributes<HTMLElement>, VariantProps<typeof textVariants> {
    as?: React.ElementType;
}

const Text = React.forwardRef<HTMLElement, TextProps>(
    ({ className, variant, weight, as: Component = "p", children, ...props }, ref) => {
        return (
            <Component ref={ref} className={cn(textVariants({ variant, weight, className }))} {...props}>
                {children}
            </Component>
        );
    }
);
Text.displayName = "Text";

export { Heading, Text, headingVariants, textVariants };
export type { HeadingProps, TextProps };
