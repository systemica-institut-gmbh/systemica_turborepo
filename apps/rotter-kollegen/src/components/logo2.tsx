import React from "react";
import Image from "next/image";

function Logo2() {
    return (
        <div className={"group-hover:animate-[scroll-up_0.8s_ease-in-out_forwards]"}>
            <Image src={"/minilogo.svg"} width={58.33} height={51.77} alt={"logo"}></Image>
        </div>
    );
}

export { Logo2 };
