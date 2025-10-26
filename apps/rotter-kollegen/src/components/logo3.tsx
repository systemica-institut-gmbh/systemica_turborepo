import React from "react";
import Image from "next/image";

function Logo3() {
    return (
        <div className={"group-hover:animate-[scroll-up_0.8s_ease-in-out_forwards]"}>
            <Image
                src={"/logo/rotten-kollegen-white-logo.svg"}
                width={109}
                height={34}
                alt={"logo"}
                style={{ height: 'auto' }}
            />
        </div>
    );
}

export { Logo3 };
