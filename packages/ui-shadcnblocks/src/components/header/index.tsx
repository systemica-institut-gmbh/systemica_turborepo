"use client";
import React, { JSX } from "react";

import { Menu } from "lucide-react";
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

interface MenuItem {
    title: string;
    url: string;
    description?: string;
    icon?: React.ReactNode;
    items?: MenuItem[];
}

interface HeaderProps {
    logo?: JSX.Element;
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

const Header = ({ logo, menu, auth }: HeaderProps) => {
    return (
        <section className={"border-b py-4"}>
            <div className={"md:px-24"}>
                {/* Desktop Menu */}
                <nav className={"hidden justify-between lg:flex"}>
                    {/* Logo */}
                    {logo}
                    <div className={"flex items-center gap-6"}>
                        <NavigationMenu>
                            <NavigationMenuList className={"relative text-base"}>
                                {menu?.map((item) => renderMenuItem(item))}
                            </NavigationMenuList>
                        </NavigationMenu>
                    </div>
                    {auth && (
                        <div className={"flex gap-2"}>
                            <Button asChild variant={"outline"} size={"sm"}>
                                <a href={auth.login.url}>{auth.login.title}</a>
                            </Button>
                            <Button asChild size={"sm"}>
                                <a href={auth.signup.url}>{auth.signup.title}</a>
                            </Button>
                        </div>
                    )}
                </nav>
                {/* Mobile Menu */}
                <div className={"block lg:hidden"}>
                    <div className={"flex items-center justify-between"}>
                        {logo}
                        <Sheet>
                            <SheetTrigger asChild>
                                <Button variant={"outline"} size={"icon"}>
                                    <Menu className={"size-4"} />
                                </Button>
                            </SheetTrigger>
                            <SheetContent className={"overflow-y-auto"}>
                                <SheetHeader>
                                    <SheetTitle>{logo}</SheetTitle>
                                </SheetHeader>
                                <div className={"flex flex-col gap-6 p-4"}>
                                    <Accordion type={"single"} collapsible className={"flex w-full flex-col gap-4"}>
                                        {menu?.map((item) => renderMobileMenuItem(item))}
                                    </Accordion>
                                    {auth && (
                                        <div className={"flex flex-col gap-3"}>
                                            <Button asChild variant={"outline"}>
                                                <a href={auth.login.url}>{auth.login.title}</a>
                                            </Button>
                                            <Button asChild>
                                                <a href={auth.signup.url}>{auth.signup.title}</a>
                                            </Button>
                                        </div>
                                    )}
                                </div>
                            </SheetContent>
                        </Sheet>
                    </div>
                </div>
            </div>
        </section>
    );
};

const renderMenuItem = (item: MenuItem) => {
    if (item.items) {
        return (
            <NavigationMenuItem key={item.title}>
                <NavigationMenuTrigger className={"bg-inherit text-base font-normal uppercase"}>
                    {item.title}
                </NavigationMenuTrigger>
                <NavigationMenuContent
                    className={
                        "origin-top-center data-[motion=from-end]:slide-in-from-right-52 data-[motion=from-start]:slide-in-from-left-52 data-[motion=to-end]:slide-out-to-right-52 data-[motion=to-start]:slide-out-to-left-52 data-[motion^=from-]:animate-in data-[motion^=from-]:fade-in data-[motion^=to-]:animate-out data-[motion^=to-]:fade-out data-[state=closed]:animate-out data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:zoom-in-90 relative top-11 w-full overflow-hidden rounded-md border shadow md:absolute md:left-1/2 md:w-80 md:-translate-x-1/2"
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
    return (
        <NavigationMenuItem key={item.title}>
            <NavigationMenuLink
                href={item.url}
                className={
                    "hover:bg-muted hover:text-accent-foreground group inline-flex h-10 w-max items-center justify-center rounded-md px-4 py-2 font-sans text-base font-normal uppercase transition-colors"
                }
            >
                {item.title}
            </NavigationMenuLink>
        </NavigationMenuItem>
    );
};

const renderMobileMenuItem = (item: MenuItem) => {
    if (item.items) {
        return (
            <AccordionItem key={item.title} value={item.title} className={"border-b-0"}>
                <AccordionTrigger className={"py-0 text-base font-normal uppercase hover:no-underline"}>
                    {item.title}
                </AccordionTrigger>
                <AccordionContent className={"mt-2"}>
                    {item.items.map((subItem) => (
                        <SubMenuLink key={subItem.title} item={subItem} />
                    ))}
                </AccordionContent>
            </AccordionItem>
        );
    }
    return (
        <a key={item.title} href={item.url} className={"text-base font-normal uppercase"}>
            {item.title}
        </a>
    );
};

const SubMenuLink = ({ item }: { item: MenuItem }) => {
    return (
        <a
            className={
                "hover:bg-muted hover:text-accent-foreground flex select-none flex-row gap-4 rounded-md p-3 leading-none no-underline outline-none transition-colors"
            }
            href={item.url}
        >
            <div className={"text-muted-foreground"}>{item.icon}</div>
            <div>
                <div className={"text-sm font-semibold"}>{item.title}</div>
                {item.description && <p className={"text-muted-foreground text-sm leading-snug"}>{item.description}</p>}
            </div>
        </a>
    );
};

export { Header };
