"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

interface SubItem {
    href: string;
    label: string;
}

interface NavItem {
    href?: string;
    label: string;
    isExpandable?: boolean;
    subItems?: SubItem[];
}

const Header = () => {
    const pathname = usePathname();
    const [isDarkMode, setIsDarkMode] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isServicesExpanded, setIsServicesExpanded] = useState(false);

    const navItems: NavItem[] = [
        { href: "/", label: "home" },
        { href: "/uber-mich", label: "über mich" },
        {
            href: "/therapie-und-beratungsangebote",
            label: "therapie- und beratungsangebote",
            isExpandable: true,
            subItems: [
                { href: "/einzeltherapie", label: "Einzeltherapie" },
                { href: "/gruppentherapie", label: "Gruppentherapie" },
                { href: "/psychodiagnostik-symptom-screening", label: "Psychodiagnostik-Symptom-Screening" },
                { href: "/psychologische-beratung", label: "Psychologische Beratung" },
                { href: "/coaching", label: "Coaching" },
                { href: "/paarberatung-und-therapie", label: "Paarberatung und -therapie" },
                { href: "/familientherapie", label: "Familientherapie" },
                { href: "/teamentwicklung", label: "Teamentwicklung" },
                { href: "/seminare-und-workshops", label: "Seminare und Workshops" },
            ],
        },
        { href: "/psychotherapie", label: "psychotherapie" },
        { href: "/kosten", label: "kosten" },
        { href: "/kontakt-und-impressum", label: "kontakt und impressum" },
    ];

    // Initialize theme from localStorage or system preference
    useEffect(() => {
        const savedTheme = localStorage.getItem("theme");
        const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

        if (savedTheme === "dark" || (!savedTheme && systemPrefersDark)) {
            setIsDarkMode(true);
            document.documentElement.classList.add("dark");
        } else {
            setIsDarkMode(false);
            document.documentElement.classList.remove("dark");
        }
    }, []);

    const toggleTheme = () => {
        const newTheme = !isDarkMode;
        setIsDarkMode(newTheme);

        if (newTheme) {
            document.documentElement.classList.add("dark");
            localStorage.setItem("theme", "dark");
            console.log("Dark mode enabled");
        } else {
            document.documentElement.classList.remove("dark");
            localStorage.setItem("theme", "light");
            console.log("Light mode enabled");
        }

        // Debug: Check if class was added
        console.log("HTML classes:", document.documentElement.classList.toString());
    };

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    const closeMobileMenu = () => {
        setIsMobileMenuOpen(false);
        setIsServicesExpanded(false);
    };

    const closeMobileMenuKeepServices = () => {
        setIsMobileMenuOpen(false);
        // Keep services expanded when clicking sub-item links
    };

    const toggleServices = () => {
        setIsServicesExpanded(!isServicesExpanded);
    };

    return (
        <>
            <header className="py-3">
                <div className="mx-auto max-w-7xl px-4 lg:px-6">
                    {/* Header Row - Logo left, Mobile menu right on small screens */}
                    <div className="flex items-center justify-between xl:hidden">
                        {/* Logo - Left side */}
                        <div className="flex-shrink-0">
                            <Link href="/" className="text-3xl font-bold">
                                <Image
                                    src={isDarkMode ? "/dark_logo.png" : "/logo.png"}
                                    alt="sysbehave"
                                    width={148}
                                    height={56}
                                />
                            </Link>
                        </div>

                        {/* Mobile menu button - Right side */}
                        <button
                            onClick={toggleMobileMenu}
                            className="text-heading-text transition-colors duration-200"
                            aria-label="Toggle mobile menu"
                        >
                            <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M4 6h16M4 12h16M4 18h16"
                                />
                            </svg>
                        </button>
                    </div>

                    {/* Centered Logo for xl screens and above */}
                    <div className="mb-8 hidden justify-center xl:flex">
                        <Link href="/" className="text-3xl font-bold">
                            <Image
                                src={isDarkMode ? "/dark_logo.png" : "/logo.png"}
                                alt="sysbehave"
                                width={148}
                                height={56}
                            />
                        </Link>
                    </div>

                    {/* Navigation - Hidden on screens smaller than xl */}
                    <nav className="hidden justify-center xl:flex">
                        <div className="flex flex-wrap justify-center space-x-5">
                            {navItems.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href || "#"}
                                    className={`group relative text-[17px] font-normal transition-all duration-200 ease-in-out ${
                                        pathname === item.href
                                            ? "text-primary dark:text-primary"
                                            : "text-heading-text dark:text-heading-text hover:text-primary dark:hover:text-primary"
                                    }`}
                                >
                                    {item.label}
                                    {/* Hover underline effect */}
                                    <span
                                        className={`bg-primary absolute bottom-[3px] left-0 h-px w-0 transition-all duration-200 ease-in-out group-hover:w-full`}
                                    ></span>
                                </Link>
                            ))}

                            {/* Theme Toggle Button */}
                            <button
                                onClick={toggleTheme}
                                className="text-heading-text hover:text-primary dark:text-heading-text dark:hover:text-primary group relative cursor-pointer text-[17px] font-normal transition-all duration-200 ease-in-out"
                                aria-label="Toggle light/dark mode"
                            >
                                h/d
                                {/* Hover underline effect */}
                                <span
                                    className={`bg-primary absolute bottom-[3px] left-0 h-px w-0 transition-all duration-200 ease-in-out group-hover:w-full`}
                                ></span>
                            </button>
                        </div>
                    </nav>
                </div>
            </header>

            {/* Mobile Menu Overlay */}
            {isMobileMenuOpen && (
                <div className="bg-background dark:bg-background fixed inset-0 z-50 xl:hidden">
                    {/* Header with logo and close button */}
                    <div className="flex items-center justify-end p-4">
                        <button
                            onClick={closeMobileMenu}
                            className="text-heading-text dark:text-heading-text transition-colors duration-200"
                            aria-label="Close mobile menu"
                        >
                            <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M6 18L18 6M6 6l12 12"
                                />
                            </svg>
                        </button>
                    </div>

                    {/* Navigation Items */}
                    <nav className="px-9 py-4">
                        <div className="space-y-1.5">
                            {navItems.map((item) => (
                                <div key={item.label}>
                                    {item.isExpandable ? (
                                        <div className="space-y-1.5">
                                            <button
                                                onClick={toggleServices}
                                                className="text-body-text dark:text-body-text w-full text-left text-[28px] font-semibold transition-colors duration-200"
                                            >
                                                {item.label}
                                            </button>

                                            {/* Sub-menu items */}
                                            {isServicesExpanded && item.subItems && (
                                                <div className="space-y-1.5 pl-6">
                                                    {item.subItems.map((subItem) => (
                                                        <Link
                                                            key={subItem.href}
                                                            href={subItem.href}
                                                            onClick={closeMobileMenuKeepServices}
                                                            className={`block w-full break-words text-left text-[28px] font-semibold transition-colors duration-200 ${
                                                                pathname === subItem.href
                                                                    ? "text-primary dark:text-primary"
                                                                    : "text-body-text dark:text-body-text hover:text-primary dark:hover:text-primary"
                                                            }`}
                                                        >
                                                            {subItem.label}
                                                        </Link>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    ) : (
                                        <Link
                                            href={item.href!}
                                            onClick={closeMobileMenu}
                                            className={`block break-words text-[28px] font-semibold ${
                                                pathname === item.href
                                                    ? "text-primary dark:text-primary"
                                                    : "text-body-text dark:text-body-text hover:text-primary dark:hover:text-primary"
                                            }`}
                                        >
                                            {item.label}
                                        </Link>
                                    )}
                                </div>
                            ))}
                        </div>
                        <button
                            type="button"
                            onClick={toggleTheme}
                            className="text-body-text dark:text-body-text hover:text-primary dark:hover:text-primary block text-left text-[28px] font-semibold transition-colors duration-200"
                            aria-label="Toggle light/dark mode"
                        >
                            h/d
                        </button>
                    </nav>
                </div>
            )}
        </>
    );
};

export default Header;
