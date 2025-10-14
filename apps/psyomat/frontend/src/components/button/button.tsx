"use client";

import { RightArrowIcon } from "@utils/svg";
import { useRouter } from "next/navigation";

interface PButtonProps {
    text: string;
    href?: string;
    classname?: string;
    chvron?: boolean;
}

export const PButton = ({ text, href, classname = "", chvron = false }: PButtonProps) => {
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

interface PButtonSubmitProps {
    text: string;
    onClick?: () => void;
    classname?: string;
    chvron?: boolean;
}

export const PButtonSubmit = ({ text, onClick, classname = "", chvron = false }: PButtonSubmitProps) => {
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

interface BFortfahrenProps {
    isValidData: boolean;
    onClick?: (() => void) | null;
    text?: string;
}

export const BFortfahren = ({ isValidData, onClick = null, text = "Fortfahren" }: BFortfahrenProps) => {
    return (
        <button
            className={`bg:[#02010100] rounded-full border-[1px] border-[#D9D9D9] px-[12px] py-[3px] text-base font-medium text-[#282828] hover:border-[#282828] hover:bg-[#f5f5f5] focus:border-[#D9D9D9] focus:outline-[#D9D9D9] focus:ring-0 ${
                !isValidData ? "opacity-[0.5]" : ""
            } `}
            type="submit"
            disabled={!isValidData}
            onClick={onClick || undefined}
        >
            {text}
        </button>
    );
};

interface SelectionButtonProps {
    text: string;
    isSelected: boolean;
    onClick: () => void;
    className?: string;
}

export const SelectionButton = ({ text, isSelected, onClick, className = "" }: SelectionButtonProps) => {
    return (
        <button
            className={`w-full rounded-[8px] border-[1px] border-[#D9D9D9] p-[16px_0px_16px_16px] text-left text-base font-semibold text-[#282828] focus:outline-none focus:ring-0 active:bg-[#F5F5F5] ${
                isSelected ? "bg-[#FFF1DD]" : "hover:border-[#282828] hover:bg-[#F5F5F5]"
            } ${className}`}
            onClick={onClick}
        >
            {text}
        </button>
    );
};
