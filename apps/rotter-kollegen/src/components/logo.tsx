import React from "react";
import Image from "next/image";

function Logo() {
  return (
    <div>
      <Image
        src={"/rotter-kollegen-logo.svg"}
        width={109}
        height={50}
        alt={""}
      ></Image>
    </div>
  );
}

export { Logo };
