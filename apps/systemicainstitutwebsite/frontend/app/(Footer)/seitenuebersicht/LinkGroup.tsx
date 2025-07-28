import Link from "next/link";

import { SiteLinkGroup } from "@interfaces/index";

const LinkGroup = ({ group }: { group: SiteLinkGroup }) => {
    return (
        <div>
            <Link href={group.titleUrl} className="font-semibold text-[#363f4a]">
                {group.title}
            </Link>

            <ul className="mt-2 flex flex-col gap-2 md:mt-4 md:gap-4">
                {group.links.map((link, i) => (
                    <li key={i}>
                        <Link href={link.url} target={link.target ?? "_self"} className="text-[#1e9091]">
                            {link.text}
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default LinkGroup;
