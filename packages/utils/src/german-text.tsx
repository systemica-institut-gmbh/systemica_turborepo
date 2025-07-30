import { useMemo } from "react";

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

function GermanText({ children, className = "" }) {
    // Process text only once when children change
    const processedText = useMemo(() => {
        if (typeof children !== "string") return children;
        return tp.execute(children);
    }, [children]);

    return <span className={className} dangerouslySetInnerHTML={{ __html: processedText }} />;
}

export { GermanText };
