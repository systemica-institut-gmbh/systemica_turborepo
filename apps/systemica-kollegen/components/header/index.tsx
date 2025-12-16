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
import { Text } from "../ui/typography";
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
    const [isSheetOpen, setIsSheetOpen] = React.useState(false);
    const [isVisible, setIsVisible] = React.useState(true);
    const pathname = usePathname();
    const lastScrollY = React.useRef(0);

    const closeSheet = () => {
        setIsSheetOpen(false);
    };

    // Get first team member ID for desktop navigation
    const firstTeamMemberId = teamMembers?.[0]?.id;

    React.useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;

            if (currentScrollY < 10) {
                // Always show header at the top
                setIsVisible(true);
            } else if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
                // Scrolling down - hide header
                setIsVisible(false);
            } else if (currentScrollY < lastScrollY.current) {
                // Scrolling up - show header
                setIsVisible(true);
            }

            lastScrollY.current = currentScrollY;
        };

        window.addEventListener("scroll", handleScroll, { passive: true });

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    // Close mobile menu when viewport switches to desktop
    React.useEffect(() => {
        const handleResize = () => {
            // Check if viewport is desktop size (lg breakpoint = 1024px)
            if (window.innerWidth >= 1024 && isSheetOpen) {
                setIsSheetOpen(false);
            }
        };

        window.addEventListener("resize", handleResize);

        return () => {
            window.removeEventListener("resize", handleResize);
        };
    }, [isSheetOpen]);

    return (
        <header className={cn("fixed top-0 left-0 right-0 z-50 transition-transform duration-300", !isVisible && "-translate-y-full")}>
            {/* Desktop Menu */}
            <nav className={cn("bg-light-teal text-primary-text hidden w-full lg:flex")}>
                <div className={"container"}>
                    <div className={"flex w-full items-center justify-between lg:px-4 xl:px-16 2xl:px-24"}>
                        <Link className={"group hidden flex-shrink-0 py-5 md:block"} href={"/"}>
                            {logo}
                        </Link>
                        <div className={"flex p-4 pr-8"}>
                            <NavigationMenu>
                                <NavigationMenuList className={"gap-6"}>
                                    {menu?.map((item) => renderMenuItem(item, pathname, firstTeamMemberId))}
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
            <div className={cn("bg-light-teal text-primary-text container block w-full lg:hidden")}>
                <div className={"flex items-center justify-between lg:px-4 xl:px-16 2xl:px-24"}>
                    <Link className={"group hidden flex-shrink-0 py-4 md:block"} href={"/"}>
                        {logo}
                    </Link>
                    <Link className={"group flex-shrink-0 py-5 md:hidden"} href={"/"}>
                        {logo3}
                    </Link>
                    <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
                        <SheetTrigger asChild>
                            <Button variant={"ghost"} className={"rounded-full"} size={"icon"}>
                                <HamburgerIcon />
                            </Button>
                        </SheetTrigger>
                        <SheetContent
                            className={"bg-light-teal border-primary text-primary-text z-[70] w-full overflow-y-auto p-0"}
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
        <div className="h-full">
            <div className="px-6 py-4 sm:px-8 lg:px-16 xl:px-24">
                <SheetHeader className="p-0">
                    <SheetTitle className="text-left">
                        <div className={"h-fit w-fit py-4"}>
                            <Link className={"group flex-shrink-0"} href={"/"} onClick={onNavigate}>
                                {logo}
                            </Link>
                        </div>
                    </SheetTitle>
                </SheetHeader>
            </div>
            <div className="px-6 sm:px-8 lg:px-16 xl:px-24">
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
            </div>
        </div>
    );
};

const renderMenuItem = (item: MenuItem, currentPath: string, firstTeamMemberId?: string) => {
    if (item.items) {
        const isActive = item.items.some((subItem) => subItem.url === currentPath);
        return (
            <NavigationMenuItem key={item.title}>
                <NavigationMenuTrigger
                    className={cn(
                        "group bg-inherit tracking-normal hover:bg-inherit",
                        isActive && "text-orange-accent"
                    )}
                >
                    <Text variant="navitem" weight="bold" as="span" className={cn(isActive && "text-orange-accent")}>
                        {item.title}
                    </Text>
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

    const isActive = isItemActive(item.url, currentPath);

    return (
        <NavigationMenuItem key={item.title}>
            <NavigationMenuLink asChild>
                <UnderlineLink href={item.url} glowing={item.title === "Kontakt"} underlined={isActive}>
                    <Text variant="navitem" weight="bold" as="span" className={cn(isActive && "text-orange-accent")}>
                        {item.title}
                    </Text>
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
    isMobile = false,
}: {
    children: React.ReactNode;
    glowing?: boolean;
    href: string;
    underlined?: boolean;
    onClick?: () => void;
    isMobile?: boolean;
}) => {
    return (
        <span className={cn("relative", !isMobile && "ml-4")}>
            <Link
                href={href}
                className="relative inline-block no-underline transition-all duration-200"
                onClick={onClick}
            >
                {glowing && <GlowingDot variant={"secondary"} />}
                {children as any}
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
                <AccordionTrigger className={"py-0 tracking-normal hover:no-underline"}>
                    <Text variant="navitemmobile" weight="bold" as="span">
                        {item.title}
                    </Text>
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
    const isActive = isItemActive(item.url, currentPath);

    return (
        <div key={item.title}>
            <UnderlineLink
                href={item.url}
                glowing={item.title === "Kontakt"}
                underlined={isActive}
                onClick={onNavigate}
                isMobile={true}
            >
                <Text variant="navitemmobile" weight="bold" as="span" className={cn(isActive && "text-orange-accent")}>
                    {item.title}
                </Text>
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
                <Text variant="submenuTitle" as="div">
                    {item.title}
                </Text>
                {item.description && (
                    <Text variant="submenuDescription" as="p">
                        {item.description}
                    </Text>
                )}
            </div>
        </a>
    );
};

function isItemActive(itemUrl: string, currentPath: string) {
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
