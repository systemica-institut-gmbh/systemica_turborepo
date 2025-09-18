import Image, { StaticImageData } from "next/image";
import Link from "next/link";

import rightArrow from "@/public/images/icons/right-arrow-blue-obtuse.svg";

const NavLink = ({
    text = "Navigation",
    href,
    icon = rightArrow,
    inline = false,
    color = "text-[#005859]",
    target = "_blank",
    style,
}: {
    text?: string;
    href: string;
    icon?: StaticImageData;
    target?: string;
    inline?: boolean;
    color?: string;
    style?: React.CSSProperties;
}) => {
    return (
        <span>
            <Link
                href={href}
                target={target}
                className={`flex items-center gap-2 font-[500] ${color} hover:underline`}
                style={style}
            >
                <span>
                    {text}
                    {inline && (
                        <Image
                            src={icon}
                            className="ml-1 inline-block h-3"
                            // className='inline-block ml-1 h-2 md:h-3'
                            alt="right-chevron"
                        />
                    )}
                </span>
                {!inline && (
                    <Image
                        src={icon}
                        alt="right-chevron"
                        className="ml-1 h-3"
                        // className='ml-1 h-2 md:h-3'
                    />
                )}
            </Link>
        </span>
    );
};

export default NavLink;
