import Image, { StaticImageData } from "next/image";
import Link from "next/link";

import rightChevron from "@/public/images/icons/Path.svg";
// import rightChevron from '@/public/images/icons/right-chevron.svg';

const NavLink = ({
    text = "Navigation",
    href,
    icon = rightChevron,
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
                    <span>{text}</span>
                    {inline && (
                        <Image
                            src={icon}
                            className="object-fit ml-1 inline-block h-[0.55rem] w-auto"
                            // className='inline-block md:ml-2 h-2 md:h-3'
                            alt="right-chevron"
                        />
                    )}
                    {!inline && (
                        <Image
                            src={icon}
                            alt="right-chevron"
                            className="ml-1 inline-block h-3 w-auto"
                            // className='md:ml-2 h-2 md:h-3'
                        />
                    )}
                </span>
            </Link>
        </span>
    );
};

export default NavLink;
