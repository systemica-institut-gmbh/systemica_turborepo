import React from "react";
import Image from "next/image";

function Logo2() {
    return <Image src={"/logo/systemica-white.svg"} width={36} height={32} alt={"Systemica Kollegen Logo"} style={{ height: 'auto' }} />;
}

export { Logo2 };
