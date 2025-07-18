import React from "react";
import Image from "next/image";

function Logo() {
    return (
        <div>
            <Image src={"/rotter-kollegen-logo.svg"} width={165} height={51.77} alt={"logo"}></Image>
        </div>
    );
}

export { Logo };
