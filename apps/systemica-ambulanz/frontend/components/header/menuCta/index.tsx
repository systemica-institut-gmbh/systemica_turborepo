"use client";

import { useEffect, useState, ReactElement } from "react";
import Link from "next/link";

const classNames = "font-[500] duration-[1.6s] delay-1000";
const content1 = (
    <>
        Als Neupatient:in können Sie uns unter{" "}
        <Link href={"tel:073171886242"} className={classNames}>
            0731 718 862 42
        </Link>{" "}
        erreichen oder unser{" "}
        <Link href={"/patientinnenportal"} className={classNames}>
            digitales Patient:innenportal
        </Link>{" "}
        nutzen, um einen Termin zu vereinbaren.
    </>
);

const content2 = (
    <>
        Um als Neupatient:in aufgenommen zu werden, können Sie uns zentral unter{" "}
        <Link href={"tel:073171886242"} className={classNames}>
            0731 718 862 42
        </Link>{" "}
        kontaktieren oder unser{" "}
        <Link href={"/patientinnenportal"} className={classNames}>
            digitales Patient:innenportal
        </Link>{" "}
        nutzen.
    </>
);

const content3 = (
    <>
        Bei Fragen zu unserem digitalen Patient:innenportal können Sie uns unter{" "}
        <Link href={"tel:073171886242"} className={classNames}>
            0731 718 862 42
        </Link>{" "}
        erreichen.
    </>
);

const MenuCTA = ({ content = 1 }: { content?: number }) => {
    const [ctaIsVisible, setCtaIsVisible] = useState(false);
    let [ctaTheme, setCtaTheme] = useState("bg-[#1e9091] text-white [&_a]:text-white");

    useEffect(() => {
        setCtaIsVisible(() => true);
        setTimeout(() => {
            setCtaTheme(() => "bg-[#e2f2f2] text-[#363f4a] [&_a]:text-[#1e9091]");
        }, 2500);
    }, []);

    let displayedContent: ReactElement | null = null;

    switch (content) {
        case 1: {
            displayedContent = content1;
            break;
        }
        case 2: {
            displayedContent = content2;
            break;
        }
        case 3: {
            displayedContent = content3;
            break;
        }
    }

    return (
        <div
            className={`${
                ctaIsVisible ? "translate-y-0" : "-translate-y-full"
            } transition-all duration-[1.6s] ${ctaTheme} z-10 mb-8 w-full px-2 py-3 text-center text-sm leading-5 tracking-normal delay-1000 md:-mt-[0.6rem] md:py-4 md:text-sm`}
        >
            {displayedContent}
        </div>
    );
};

export default MenuCTA;
