import React from "react";
import Image from "next/image";

function Logo2() {
    return <Image src={"/logo/minilogo.svg"} width={36} height={32} alt={"logo"} style={{ height: 'auto' }} />;
}

export { Logo2 };
