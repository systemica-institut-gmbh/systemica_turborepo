import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@repo/utils";

// Heading component variants
const headingVariants = cva("text-primary-text font-serif font-bold leading-tight tracking-tight", {
    variants: {
        level: {
            h1: "text-xl md:text-2xl lg:text-3xl",
            h2: "text-lg md:text-xl lg:text-2xl",
            h3: "text-md md:text-lg lg:text-xl",
            h4: "text-base md:text-lg",
            h5: "text-sm md:text-base",
            h6: "text-sm",
            mobileTitle: "text-[24px] leading-[29px]",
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
            body: "text-md md:text-paragraph text-secondary-text",
            caption: "text-sm text-secondary-text",
            small: "text-xs text-secondary-text",
            lead: "text-lg text-secondary-text",
            muted: "text-sm text-muted-foreground",
            paragraph: "text-paragraph text-primary-text",
            medium: "text-md text-primary-text",
            mobileText: "text-[14px] leading-[18px]",
        },
        weight: {
            normal: "font-normal",
            medium: "font-medium",
            semibold: "font-semibold",
            bold: "font-bold",
        },
    },
    defaultVariants: {
        variant: "body",
        weight: "normal",
    },
});

// Heading Component
interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement>, VariantProps<typeof headingVariants> {
    as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
    level?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
}

const Heading = React.forwardRef<HTMLHeadingElement, HeadingProps>(
    ({ className, level, as, children, ...props }, ref) => {
        const Component = (as || level || "h2") as React.ElementType;

        return (
            <Component ref={ref} className={cn(headingVariants({ level, className }))} {...props}>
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
