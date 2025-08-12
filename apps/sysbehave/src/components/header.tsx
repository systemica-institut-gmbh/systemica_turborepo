"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

const Header = () => {
    const pathname = usePathname();

    const navItems = [
        { href: "/", label: "home" },
        { href: "/uber-mich", label: "über mich" },
        { href: "/therapie-und-beratungsangebote", label: "therapie- und beratungsangebote" },
        { href: "/psychotherapie", label: "psychotherapie" },
        { href: "/kosten", label: "kosten" },
        { href: "/kontakt-und-impressum", label: "kontakt und impressum" },
        { href: "/hd", label: "h/d" },
    ];

    return (
        <header className="py-3">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Logo */}
                <div className="mb-8 flex justify-center">
                    <Link
                        href="/"
                        className="text-primary text-3xl font-bold transition-transform duration-200 hover:scale-105"
                    >
                        <Image src="/logo.png" alt="sysbehave" width={148} height={56} />
                    </Link>
                </div>

                {/* Navigation */}
                <nav className="flex justify-center">
                    <div className="flex flex-wrap justify-center space-x-5">
                        {navItems.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`group relative text-[17px] font-normal transition-all duration-200 ease-in-out ${
                                    pathname === item.href ? "text-primary" : "text-heading-text hover:text-primary"
                                }`}
                            >
                                {item.label}
                                {/* Hover underline effect */}
                                <span
                                    className={`bg-primary absolute bottom-[3px] left-0 h-px w-0 transition-all duration-200 ease-in-out group-hover:w-full`}
                                ></span>
                            </Link>
                        ))}
                    </div>
                </nav>

                {/* Mobile menu button */}
                <div className="mt-4 flex justify-center md:hidden">
                    <button className="text-heading-text hover:text-primary transition-colors duration-200">
                        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M4 6h16M4 12h16M4 18h16"
                            />
                        </svg>
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;
