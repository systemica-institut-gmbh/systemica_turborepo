import { Dispatch, SetStateAction, ReactElement } from "react";
import Link from "next/link";

import { desktopLinks } from "./menuLinks";
import PingAnimation from "../custom/PingAnimation";
import { MdKeyboardArrowDown } from "react-icons/md";

const DesktopMenu = ({ setActiveMenu }: { setActiveMenu: Dispatch<SetStateAction<ReactElement[] | null>> }) => {
    return (
        <ul className="relative hidden max-w-4xl flex-1 flex-wrap justify-between gap-9 text-sm lg:flex">
            {desktopLinks.map((link) => (
                <li key={link.label}>
                    <Link
                        href={link.href}
                        target={link.target ?? "_self"}
                        className="group flex items-center gap-1 text-[#f4f5f5]"
                        onMouseOver={() => setActiveMenu(link.hoverContent ?? null)}
                    >
                        <span className="relative h-fit w-fit font-normal">
                            {link.label}
                            {link.label === "Portal" && <PingAnimation />}
                        </span>

                        {link.hoverContent && (
                            <MdKeyboardArrowDown className="arrow text-lg transition duration-300 group-hover:rotate-180" />
                        )}
                    </Link>
                </li>
            ))}
        </ul>
    );
};

export default DesktopMenu;
