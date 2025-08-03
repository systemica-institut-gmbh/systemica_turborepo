"use client";
import React, { useEffect, useState } from "react";

import { cn } from "@repo/utils";

interface TypewriterTextProps {
    text: string;
    className?: string;
}

export default function TypewriterText({ text, className }: TypewriterTextProps) {
    const [displayText, setDisplayText] = useState("");
    const [showCursor, setShowCursor] = useState(true);

    useEffect(() => {
        let currentIndex = 0;
        const intervalId = setInterval(() => {
            if (currentIndex <= text.length) {
                setDisplayText(text.slice(0, currentIndex));
                currentIndex++;
            } else {
                clearInterval(intervalId);
            }
        }, 100); // Adjust typing speed here (milliseconds)

        // Cursor blinking effect
        const cursorInterval = setInterval(() => {
            setShowCursor((prev) => !prev);
        }, 530); // Cursor blink speed

        return () => {
            clearInterval(intervalId);
            clearInterval(cursorInterval);
        };
    }, [text]);

    return (
        <span className={cn("text-primary-text whitespace-normal break-words", className)}>
            {displayText}
            <span
                className={cn("text-quaternary opacity-0 transition-opacity", showCursor && "opacity-100")}
                aria-hidden={"true"}
            >
                |
            </span>
        </span>
    );
}
