import React from "react";

import { cn } from "@repo/utils";

interface GlowingDotProps {
    variant?: "default" | "secondary";
}
function GlowingDot({ variant }: GlowingDotProps) {
    return (
        <>
            <span
                className={cn(
                    "border-background absolute right-[3px] top-0 z-0 h-3 w-3 rounded-full border-[3px] bg-pink-500",
                    variant == "secondary" && "-right-4 -top-1 h-2.5 w-2.5 border-none"
                )}
            />

            <span
                className={cn(
                    "absolute right-[3px] top-0 z-0 h-3 w-3 animate-ping rounded-full bg-pink-500",
                    variant == "secondary" && "-right-[19.5px] -top-[6.25px] h-4 w-4 border-0"
                )}
            />
        </>
    );
}

export { GlowingDot };
