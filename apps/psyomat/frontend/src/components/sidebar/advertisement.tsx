import Link from "next/link";
import Image from "next/image";
import { PButton } from "@components/button/button";

const Advertisement = () => {
    return (
        <div className="bottom-0 left-0 bg-[#FFF1DD] pt-[16px]">
            <h2 className="px-[24px] text-[24px] font-semibold leading-[31.39px] text-[#EA3B4A]">Von uns empfohlen</h2>
            <p className="mt-[16px] px-[24px] text-[20px] font-normal leading-[24px] text-[#282828]">
                Psychotherapieausbildung bei Systemica in Ulm, Stuttgart und Karlsruhe.
            </p>

            <Link href="https://systemica-institut.de/" target="_blank" className="m-auto flex justify-center">
                <PButton
                    text="Mehr erfahren"
                    href=""
                    classname="py-[2px] px-[66px] text-[20px] font-medium leading-[26px] mt-[24px]"
                    chvron={false}
                />
            </Link>
            <Image src="/public/Assets/Images/Woman.png" alt="woman" className="m-auto !mt-[32px]" />
        </div>
    );
};
export default Advertisement;
