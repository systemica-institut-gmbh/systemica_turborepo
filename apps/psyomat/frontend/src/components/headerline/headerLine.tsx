import Link from "next/link";
import React, { useEffect, useState } from "react";

const Headerline = () => {
    const [screenWidth, setScreenWidth] = useState(typeof window !== "undefined" ? window.innerWidth : 0);

    useEffect(() => {
        const div = document.querySelector(".animated-div");

        const moveAndChangeColor = () => {
            const divElement = div as HTMLElement;
            divElement.style.top = "58px";
            setTimeout(() => {
                divElement.classList.add("change-color");
            }, 5000);
        };
        setTimeout(moveAndChangeColor, 1000);

        window.onresize = () => {
            setScreenWidth(window.innerWidth);
        };

        window.onbeforeunload = function () {
            window.scrollTo(0, 0);
        };

        return () => {
            window.onresize = null;
            window.onbeforeunload = null;
        };
    }, [screenWidth]);

    return (
        <div className="animated-div z-[1] w-full bg-[#FFF1DD] px-[20px] pb-[10px] pt-[14px] md:px-0 md:pb-[16px] md:pt-[18px]">
            <p className="!font-Assistant text-center text-base font-normal leading-[21px]">
                <span className="font-medium">
                    <Link href="/multistep-form" className="hover:text-current">
                        Psy-o-mat®
                    </Link>
                </span>{" "}
                - die kostenfreie Entscheidungshilfe für die Wahl des passenden Psychotherapieverfahrens.
            </p>
        </div>
    );
};

export default Headerline;
