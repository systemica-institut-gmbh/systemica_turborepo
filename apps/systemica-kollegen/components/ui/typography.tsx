import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@repo/utils";

// Heading component variants
const headingVariants = cva("text-primary-text tracking-tight", {
    variants: {
        level: {
            h1: "text-[32px] leading-[42px] lg:text-[54px] lg:leading-[65px] font-medium font-[family-name:var(--font-playfair)]",
            hero: "text-[32px] leading-[35px] lg:text-[50px] lg:leading-[55px] font-medium font-[family-name:var(--font-playfair)]",
            h2: "text-lg md:text-xl lg:text-2xl leading-tight font-bold font-[family-name:var(--font-playfair)]",
            h3: "text-md md:text-lg lg:text-[32px] lg:leading-[42px] leading-tight font-semibold font-[family-name:var(--font-playfair)]",
            h4: "text-base md:text-lg text-primary-text mb-6 text-[24px] leading-[31px] leading-tight font-bold font-[family-name:var(--font-playfair)]",
            h5: "text-sm md:text-base leading-tight font-bold font-[family-name:var(--font-playfair)]",
            h6: "text-sm leading-tight font-bold font-[family-name:var(--font-playfair)]",
            orangebox:
                "text-[18px] leading-[24px] md:text-[24px] md:leading-[30px] font-medium font-[family-name:var(--font-playfair)]",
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
        level: "h2",
        weight: "bold",
    },
});

// Text component variants
const textVariants = cva("", {
    variants: {
        variant: {
            body: "font-poppins text-[14px] leading-[21px] text-primary-text lg:text-[16px] lg:leading-[24px] font-light",
            caption: "text-sm text-primary-text leading-normal",
            small: "text-xs text-primary-text leading-normal",
            lead: "text-lg text-primary-text leading-relaxed",
            muted: "text-sm text-muted-foreground leading-normal",
            paragraph: "text-paragraph text-primary-text leading-relaxed font-light",
            medium: "text-[16px] leading-[24px] text-primary-text",
            subtitle:
                "text-[10px] leading-[10px] md:text-[14px] md:leading-[14px] text-orange-accent font-[family-name:var(--font-poppins)] font-light uppercase tracking-[0.35em]",
            accent: "text-[10px] leading-[10px] md:text-[14px] md:leading-[14px] text-orange-accent font-[family-name:var(--font-poppins)] font-light uppercase tracking-[0.35em]",
            primary: "text-[16px] leading-[24px] text-primary",
            herodescription: "text-[18px] leading-[23px] md:text-[26px] md:leading-[34px] text-primary-text font-light",
            legal: "font-poppins text-[14px] leading-[21px] text-primary-text lg:text-[16px] lg:leading-[24px] font-normal",
            navitem: "font-[family-name:var(--font-playfair)] text-[16px] leading-[19px] font-bold capitalize",
            navitemmobile:
                "font-[family-name:var(--font-playfair)] text-[20px] leading-[26px] md:text-[24px] md:leading-[30px] font-bold capitalize",
            submenuTitle: "text-sm font-semibold",
            submenuDescription: "text-primary-text text-sm leading-snug",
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
    level?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "hero" | "orangebox";
    suppressHydrationWarning?: boolean;
}

function Heading({ className, level, weight, as, children, suppressHydrationWarning, ...props }: HeadingProps) {
    // Map 'hero' and 'orangebox' levels to appropriate HTML tags
    const Component = (as ||
        (level === "hero" ? "h1" : level === "orangebox" ? "h3" : level) ||
        "h2") as React.ElementType;

    return (
        <Component
            className={cn(headingVariants({ level, weight, className }))}
            suppressHydrationWarning={suppressHydrationWarning}
            {...props}
        >
            {children}
        </Component>
    );
}
Heading.displayName = "Heading";

// Text Component
interface TextProps extends React.HTMLAttributes<HTMLElement>, VariantProps<typeof textVariants> {
    as?: React.ElementType;
}

function Text({ className, variant, weight, as: Component = "p", children, ...props }: TextProps) {
    return (
        <Component className={cn(textVariants({ variant, weight, className }))} {...props}>
            {children}
        </Component>
    );
}
Text.displayName = "Text";

export { Heading, Text, headingVariants, textVariants };
export type { HeadingProps, TextProps };
