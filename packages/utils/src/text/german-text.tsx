import { useMemo, ReactNode } from "react";

import Typograf from "typograf";

// Initialize typograf with German locale
const tp = new Typograf({ locale: ["de", "en-US"] });

// Enable German-specific rules
tp.enableRule([
    "common/punctuation/quote", // Fix quotation marks
    "common/nbsp/afterShortWord", // Prevent orphans
    "common/nbsp/beforeShortLastWord", // Keep short words together
    "common/space/delBeforePunctuation", // Remove spaces before punctuation
    "common/symbols/cf", // Replace (c) → ©, etc.
]);

interface GermanTextProps {
    children: ReactNode;
    className?: string;
}

function GermanText({ children, className = "" }: GermanTextProps) {
    // Process text only once when children change
    const processedText = useMemo(() => {
        if (typeof children !== "string") return children;
        return tp.execute(children);
    }, [children]);

    // If processedText is a string, use dangerouslySetInnerHTML, otherwise render as children
    if (typeof processedText === "string") {
        return <span className={className} dangerouslySetInnerHTML={{ __html: processedText }} />;
    }

    return <span className={className}>{processedText}</span>;
}

export { GermanText };
