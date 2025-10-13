"use client";

import { DropupBalckIcon, DropupIcon } from "@utils/svg";
import React, { useRef, useState } from "react";

interface AccordionProps {
    title: string;
    content: string;
    className?: string;
}

function Accordion(props: AccordionProps) {
    const content = useRef<HTMLDivElement>(null);
    const [height, setHeight] = useState("0px");
    const [active, setActive] = useState(false);
    function toggleAccordion() {
        setActive(!active);
        setHeight(active ? "0px" : `${content.current?.scrollHeight || 0}px`);
    }

    return (
        <div className="accordion__section">
            <div className={`accordion ${active ? "active" : ""}`} onClick={toggleAccordion}>
                <p className="accordion__title">{props.title}</p>
                <span style={{ marginLeft: "20px" }}>
                    {active ? (
                        <DropupIcon className="h-[10px] w-[13px] !text-[#282828] md:w-[17px]" />
                    ) : (
                        <DropupBalckIcon className="h-[10px] w-[13px] rotate-[180deg] md:w-[17px]" />
                    )}
                </span>
            </div>
            <div ref={content} style={{ maxHeight: `${height}` }} className="accordion__content">
                <div
                    className={`accordion__text ${props.className || ""}`}
                    dangerouslySetInnerHTML={{ __html: props.content }}
                />
            </div>
        </div>
    );
}

export default Accordion;
