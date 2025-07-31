import Link from "next/link";
import { usePathname } from "next/navigation";
import { PButton } from "@components/button/button";

const Sidebar = () => {
    const pathname = usePathname();

    return (
        <div>
            <div className="absolute left-0 top-0 z-10 flex h-full w-[298px] flex-col justify-between bg-white shadow-[4px_0px_8px_0px_rgba(54,63,74,0.5)] duration-300">
                <div className="p-[24px]">
                    <div className="flex items-center justify-between">
                        <PButton
                            text="Psy-o-mat® starten"
                            href={"/multistep-form"}
                            classname="py-[8px] px-[40px] text-[20px] font-medium leading-[26px]"
                            chvron={false}
                        />
                    </div>

                    <ul className="mt-[32px] p-[0%_0%_50%_0%]">
                        <li className="py-[2.5px]">
                            <Link
                                href="/"
                                className="text-base font-medium leading-[20.93px] text-[#EA3B4A] hover:text-[#EA3B4A] hover:underline"
                            >
                                Psy-o-mat®
                            </Link>
                        </li>
                        <li className="py-[2.5px]">
                            <Link
                                href="/kontakt"
                                className={`text-base font-medium leading-[20.93px] hover:text-[#EA3B4A] hover:underline ${pathname === "/kontakt" ? "text-[#EA3B4A]" : "text-[#282828]"}`}
                            >
                                Kontakt
                            </Link>
                        </li>
                        <li className="py-[2.5px]">
                            <Link
                                href="/impressum"
                                className={`text-base font-medium leading-[20.93px] hover:text-[#EA3B4A] hover:underline ${pathname === "/impressum" ? "text-[#EA3B4A]" : "text-[#282828]"}`}
                            >
                                Impressum
                            </Link>
                        </li>
                        <li className="py-[2.5px]">
                            <Link
                                href="/datenschutz"
                                className={`text-base font-medium leading-[20.93px] hover:text-[#EA3B4A] hover:underline ${pathname === "/datenschutz" ? "text-[#EA3B4A]" : "text-[#282828]"}`}
                            >
                                Datenschutz
                            </Link>
                        </li>
                    </ul>
                </div>

                {/* Placeholder for Advertisement component */}
                <div className="p-[24px]">
                    <div className="text-center text-[#646464]">
                        <p className="text-sm">Partner & Sponsoren</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Sidebar;
