"use client";

import { DropupBalckIcon, DropupIcon } from "@utils/svg";
import React, { useRef, useState } from "react";

function Accordion(props) {
    const content = useRef(null);
    const [height, setHeight] = useState("0px");
    const [active, setActive] = useState(false);
    function toggleAccordion() {
        setActive(!active);
        setHeight(active ? "0px" : `${content.current.scrollHeight}px`);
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
                <div className="accordion__text" dangerouslySetInnerHTML={{ __html: props.content }} />
            </div>
        </div>
    );
}

export default Accordion;
