import React from "react";
import Image from "next/image";

function Logo() {
    return (
        <div className={"group-hover:animate-[scroll-up_0.8s_ease-in-out_forwards]"}>
            <Image src={"/rotten-kollegen-white-logo.svg"} width={101.99} height={32} alt={"logo"}></Image>
        </div>
    );
}

export { Logo };
