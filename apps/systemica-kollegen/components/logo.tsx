import React from "react";
import Image from "next/image";

function Logo() {
    return (
        <div className={"group-hover:animate-[scroll-up_0.8s_ease-in-out_forwards]"}>
            <Image
                src={"/logo/systemica-white.svg"}
                width={165}
                height={52}
                alt={"Systemica Kollegen Logo"}
                style={{ height: 'auto' }}
            />
        </div>
    );
}

export { Logo };
