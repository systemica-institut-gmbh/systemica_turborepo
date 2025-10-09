"use client";

import React, { type JSX } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@repo/ui-shadcn/accordion";
import { Button } from "@repo/ui-shadcn/button";
import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
} from "@repo/ui-shadcn/navigation-menu";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@repo/ui-shadcn/sheet";
import { cn } from "@repo/utils";

import { GlowingDot } from "../glowing-dot";
import HamburgerIcon from "../hamburger-menu";
import { teamMembers } from "@/config/team-members";

interface MenuItem {
    title: string;
    url: string;
    description?: string;
    icon?: React.ReactNode;
    items?: MenuItem[];
}

interface HeaderProps {
    logo?: JSX.Element;
    logo2?: JSX.Element;
    logo3?: JSX.Element;
    menu?: MenuItem[];
    auth?: {
        login: {
            title: string;
            url: string;
        };
        signup: {
            title: string;
            url: string;
        };
    };
}

const Header = ({ logo, logo2, logo3, menu, auth }: HeaderProps) => {
    const [isScrolled, setIsScrolled] = React.useState(false);
    const [isSheetOpen, setIsSheetOpen] = React.useState(false);
    const pathname = usePathname();

    React.useEffect(() => {
        setIsScrolled(window.scrollY > 10);

        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const closeSheet = () => {
        setIsSheetOpen(false);
    };

    // Get first team member ID for desktop navigation
    const firstTeamMemberId = teamMembers?.[0]?.id;

    return (
        <header>
            {/* Desktop Menu */}
            {/* Primary Nav */}
            <nav
                className={cn(
                    "fixed top-[var(--cookie-banner-height,0px)] z-50 hidden w-full lg:flex",
                    isScrolled ? "-translate-y-full opacity-0 transition-all duration-300" : "translate-y-0 opacity-100"
                )}
            >
                <div className={"container"}>
                    <div className={"flex w-full items-center justify-between md:px-24"}>
                        <Link className={"bg-primary group hidden flex-shrink-0 p-5 pt-10 md:block"} href={"/"}>
                            {logo}
                        </Link>
                        <div className={"flex overflow-hidden p-4 pt-10"}>
                            <NavigationMenu>
                                <NavigationMenuList className={"text-primary-text gap-6"}>
                                    {menu?.map((item) => renderMenuItem(item, pathname, firstTeamMemberId, false))}
                                </NavigationMenuList>
                            </NavigationMenu>
                        </div>
                        {auth && (
                            <div className={"ml-auto flex flex-shrink-0 items-center gap-2"}>
                                <Button asChild variant={"outline"} size={"sm"}>
                                    <a href={auth.login.url}>{auth.login.title}</a>
                                </Button>
                                <Button asChild size={"sm"}>
                                    <a href={auth.signup.url}>{auth.signup.title}</a>
                                </Button>
                            </div>
                        )}
                    </div>
                </div>
            </nav>

            {/* Secondary Colored Navbar */}
            <nav
                className={cn(
                    "bg-primary text-primary-foreground fixed top-[var(--cookie-banner-height,0px)] z-50 hidden w-full -translate-y-full py-4 lg:flex",
                    isScrolled && "translate-y-0 opacity-100 transition-all duration-300"
                )}
            >
                <div className={"container"}>
                    <div className={"flex w-full items-center justify-between md:px-24"}>
                        <Link className={"bg-primary group hidden flex-shrink-0 md:block"} href={"/"}>
                            {logo2}
                        </Link>
                        <div className={"flex px-4"}>
                            <NavigationMenu>
                                <NavigationMenuList className={"hover:bg-primary gap-6"}>
                                    {menu?.map((item) => renderMenuItem(item, pathname, firstTeamMemberId, false))}
                                </NavigationMenuList>
                            </NavigationMenu>
                        </div>
                        {auth && (
                            <div className={"ml-auto flex flex-shrink-0 items-center gap-2"}>
                                <Button asChild variant={"outline"} size={"sm"}>
                                    <a href={auth.login.url}>{auth.login.title}</a>
                                </Button>
                                <Button asChild size={"sm"}>
                                    <a href={auth.signup.url}>{auth.signup.title}</a>
                                </Button>
                            </div>
                        )}
                    </div>
                </div>
            </nav>

            {/* Mobile Menu */}
            <div
                className={cn(
                    "container fixed z-50 block w-full lg:hidden",
                    isScrolled ? "-translate-y-full opacity-0 transition-all duration-300" : "translate-y-0 opacity-100"
                )}
                style={{ top: "var(--cookie-banner-height, 0px)" }}
            >
                <div className={"flex items-center justify-between md:px-24"}>
                    <Link className={"bg-primary group hidden flex-shrink-0 p-4 md:block"} href={"/"}>
                        {logo}
                    </Link>
                    <Link className={"bg-primary group flex-shrink-0 p-5 md:hidden"} href={"/"}>
                        {logo3}
                    </Link>
                    <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
                        <SheetTrigger asChild>
                            <Button variant={"ghost"} className={"rounded-full"} size={"icon"}>
                                <HamburgerIcon />
                            </Button>
                        </SheetTrigger>
                        <SheetContent
                            className={
                                "bg-primary border-primary text-primary-foreground z-[70] w-full overflow-y-auto"
                            }
                        >
                            <MobileSheetContent
                                logo={logo}
                                menu={menu}
                                auth={auth}
                                onNavigate={closeSheet}
                                firstTeamMemberId={firstTeamMemberId}
                            />
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
            {/* Secondary Mobile Menu */}
            <div
                className={cn(
                    "bg-primary text-primary-foreground container fixed z-50 block w-full -translate-y-full lg:hidden",
                    isScrolled && "translate-y-0 opacity-100 transition-all duration-300"
                )}
                style={{ top: "var(--cookie-banner-height, 0px)" }}
            >
                <div className={"flex items-center justify-between md:px-24"}>
                    <Link className={"bg-primary group flex-shrink-0 py-3"} href={"/"}>
                        {logo2}
                    </Link>
                    <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
                        <SheetTrigger asChild>
                            <Button variant={"ghost"} className={"text-primary-foreground rounded-full"} size={"icon"}>
                                <HamburgerIcon />
                            </Button>
                        </SheetTrigger>
                        <SheetContent
                            className={
                                "bg-primary border-primary text-primary-foreground z-[70] w-full overflow-y-auto"
                            }
                        >
                            <MobileSheetContent
                                logo={logo}
                                menu={menu}
                                auth={auth}
                                onNavigate={closeSheet}
                                firstTeamMemberId={firstTeamMemberId}
                            />
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </header>
    );
};

interface MobileSheetContentProps extends HeaderProps {
    onNavigate: () => void;
    firstTeamMemberId?: string;
}

const MobileSheetContent = ({ logo, menu, auth, onNavigate, firstTeamMemberId }: MobileSheetContentProps) => {
    const currentPath = usePathname();

    return (
        <>
            <SheetHeader>
                <SheetTitle>
                    <div className={"bg-primary h-fit w-fit p-4"}>
                        <Link className={"bg-primary group flex-shrink-0"} href={"/"} onClick={onNavigate}>
                            {logo}
                        </Link>
                    </div>
                </SheetTitle>
            </SheetHeader>
            <div className={"my-12 flex flex-col gap-6"}>
                <Accordion type={"single"} collapsible className={"flex w-full flex-col gap-4"}>
                    {menu?.map((item) => renderMobileMenuItem(item, onNavigate, currentPath, firstTeamMemberId))}
                </Accordion>
                {auth && (
                    <div className={"flex flex-col gap-3"}>
                        <Button asChild variant={"outline"}>
                            <a href={auth.login.url} onClick={onNavigate}>
                                {auth.login.title}
                            </a>
                        </Button>
                        <Button asChild>
                            <a href={auth.signup.url} onClick={onNavigate}>
                                {auth.signup.title}
                            </a>
                        </Button>
                    </div>
                )}
            </div>
        </>
    );
};

const renderMenuItem = (item: MenuItem, currentPath: string, firstTeamMemberId?: string, isMobile: boolean = false) => {
    if (item.items) {
        const isActive = item.items.some((subItem) => subItem.url === currentPath);
        return (
            <NavigationMenuItem key={item.title}>
                <NavigationMenuTrigger className={"text-md group bg-inherit font-normal uppercase hover:bg-inherit"}>
                    <span className={"relative"}>
                        {item.title}
                        <span
                            className={cn(
                                "absolute bottom-0 left-0 h-[1px] w-0 bg-current transition-all duration-300 group-hover:w-full",
                                isActive && "w-full"
                            )}
                        />
                    </span>
                </NavigationMenuTrigger>
                <NavigationMenuContent
                    className={
                        "origin-top-center text-md data-[motion=from-end]:slide-in-from-right-52 data-[motion=from-start]:slide-in-from-left-52 data-[motion=to-end]:slide-out-to-right-52 data-[motion=to-start]:slide-out-to-left-52 data-[motion^=from-]:animate-in data-[motion^=from-]:fade-in data-[motion^=to-]:animate-out data-[motion^=to-]:fade-out data-[state=closed]:animate-out data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:zoom-in-90 relative top-11 w-full overflow-hidden rounded-md border shadow md:absolute md:left-1/2 md:w-80 md:-translate-x-1/2"
                    }
                >
                    {item.items.map((subItem) => (
                        <NavigationMenuLink asChild key={subItem.title} className={"w-full"}>
                            <SubMenuLink item={subItem} />
                        </NavigationMenuLink>
                    ))}
                </NavigationMenuContent>
            </NavigationMenuItem>
        );
    }

    // Special handling for "Unser Team" link
    const linkUrl = item.title === "Team" && firstTeamMemberId ? `/team/${firstTeamMemberId}` : item.url;

    return (
        <NavigationMenuItem key={item.title}>
            <NavigationMenuLink asChild>
                <UnderlineLink
                    href={linkUrl}
                    glowing={item.title == "Kontakt"}
                    underlined={isItemActive(linkUrl, currentPath)}
                >
                    <span className={"uppercase"}>{item.title}</span>
                </UnderlineLink>
            </NavigationMenuLink>
        </NavigationMenuItem>
    );
};

const UnderlineLink = ({
    children,
    glowing = false,
    href,
    underlined = false,
    onClick,
}: {
    children: React.ReactNode;
    glowing?: boolean;
    href: string;
    underlined?: boolean;
    onClick?: () => void;
}) => {
    const [mounted, setMounted] = React.useState(false);

    React.useEffect(() => {
        setMounted(true);
    }, []);

    return (
        <span className={"group relative ml-4"}>
            <Link
                href={href}
                className="relative inline-block transition-all duration-200"
                onClick={onClick}
                style={
                    mounted
                        ? {
                              // Use multiple text-shadows to simulate bold without any layout changes
                              textShadow: underlined ? "0.5px 0 0 currentColor, -0.5px 0 0 currentColor" : "none",
                              // Ensure no font-weight changes that could cause layout shift
                              fontWeight: "inherit",
                          }
                        : {}
                }
            >
                {glowing && <GlowingDot variant={"secondary"} />}
                {children}
                <span
                    className={
                        "absolute bottom-[-20px] left-0 h-[1px] w-0 bg-current transition-all duration-300 group-hover:w-full"
                    }
                />
            </Link>
        </span>
    );
};

const renderMobileMenuItem = (
    item: MenuItem,
    onNavigate: () => void,
    currentPath: string,
    firstTeamMemberId?: string
) => {
    if (item.items) {
        return (
            <AccordionItem key={item.title} value={item.title} className={"border-b-0"}>
                <AccordionTrigger className={"text-paragraph py-0 font-normal uppercase hover:no-underline"}>
                    {item.title}
                </AccordionTrigger>
                <AccordionContent className={"mt-2"}>
                    {item.items.map((subItem) => (
                        <SubMenuLink key={subItem.title} item={subItem} onClick={onNavigate} />
                    ))}
                </AccordionContent>
            </AccordionItem>
        );
    }

    // For mobile, always use the original URL (no special handling for team)
    return (
        <div className={"text-paragraph uppercase"} key={item.title}>
            <UnderlineLink
                href={item.url}
                glowing={item.title == "Kontakt"}
                underlined={isItemActive(item.url, currentPath)}
                onClick={onNavigate}
            >
                {item.title}
            </UnderlineLink>
        </div>
    );
};

const SubMenuLink = ({ item, onClick }: { item: MenuItem; onClick?: () => void }) => {
    return (
        <a
            className={
                "hover:bg-muted hover:text-accent-foreground flex select-none flex-row gap-4 rounded-md p-4 leading-none no-underline outline-none transition-colors"
            }
            href={item.url}
            onClick={onClick}
        >
            <div className={"text-primary-text"}>{item.icon}</div>
            <div>
                <div className={"text-sm font-semibold"}>{item.title}</div>
                {item.description && <p className={"text-primary-text text-sm leading-snug"}>{item.description}</p>}
            </div>
        </a>
    );
};

function isItemActive(itemUrl, currentPath) {
    if (currentPath === itemUrl) return true;

    if (itemUrl === "/team" && currentPath.startsWith("/team/")) {
        return true;
    }

    if (currentPath.startsWith(`${itemUrl}/`)) {
        return true;
    }

    return false;
}

export { Header };
