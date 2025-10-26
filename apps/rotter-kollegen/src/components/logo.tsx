import React from "react";
import Image from "next/image";

function Logo() {
    return (
        <div className={"group-hover:animate-[scroll-up_0.8s_ease-in-out_forwards]"}>
            <Image
                src={"/logo/rotten-kollegen-white-logo.svg"}
                width={165}
                height={52}
                alt={"logo"}
                style={{ height: 'auto' }}
            />
        </div>
    );
}

export { Logo };
