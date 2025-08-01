"use client";

import { RightArrowIcon } from "@utils/svg";
import { useRouter } from "next/navigation";

export const PButton = ({ text, href, classname = "", chvron = false }) => {
    const router = useRouter();
    return (
        <button
            type="button"
            className={`flex items-center rounded-full bg-[#EA3B4A] text-[#fff] hover:bg-[#A32933] hover:text-[#fff] focus:border-none focus:outline-none focus:ring-0 ${classname}`}
            onClick={() => href && router.push(href)}
        >
            <span className={chvron ? `mr-1 w-full` : "w-full"}>{text}</span>
            {chvron && (
                <span>
                    <RightArrowIcon />
                </span>
            )}
        </button>
    );
};

export const PButtonSubmit = ({ text, onClick, classname = "", chvron = false }) => {
    return (
        <button
            type="submit"
            className={`flex items-center rounded-full bg-[#EA3B4A] text-[#fff] hover:bg-[#A32933] hover:text-[#fff] focus:border-none focus:outline-none focus:ring-0 ${classname}`}
            onClick={onClick}
        >
            <span className={chvron ? `mr-1 w-full` : "w-full"}>{text}</span>
            {chvron && (
                <span>
                    <RightArrowIcon />
                </span>
            )}
        </button>
    );
};

export const BFortfahren = ({ isValidData, onClick = null, text = "Fortfahren" }) => {
    return (
        <button
            className={`bg:[#02010100] rounded-full border-[1px] border-[#D9D9D9] px-[12px] py-[3px] text-base font-medium text-[#282828] hover:border-[#282828] hover:bg-[#f5f5f5] focus:border-[#D9D9D9] focus:outline-[#D9D9D9] focus:ring-0 ${
                !isValidData ? "opacity-[0.5]" : ""
            } `}
            type="submit"
            disabled={!isValidData}
            onClick={onClick && onClick}
        >
            {text}
        </button>
    );
};
