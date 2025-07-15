"use client";

import { type ReactNode, useState, useEffect } from "react";
import { Button } from "@blueprint/ui-shadcn";
import { cn } from "@blueprint/utils";

interface NavbarWithGuttersProps {
  logoImg?: string;
  logoText?: String;
  navigationLinks: Array<{
    label: string;
    href: string;
  }>;
  LinkComponent: React.ComponentType<{
    href: string;
    children: React.ReactNode;
  }>;
}

export const NavbarWithGutters = ({
  logoImg,
  logoText,
  navigationLinks,
  LinkComponent,
}: NavbarWithGuttersProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        className={cn(
          "w-full border-b border-[--sidebar-border] bg-white  transition-all duration-300 relative z-[999]"
        )}
      >
        <div
          className={`container mx-auto flex items-center pl-important-navbar px-3.5 sm:ps-[2.35rem] md:ps-[2.85rem] lg:ps-[5.35rem] pe-8 sm:pe-14 lg:pe-24`}
        >
          {/* Logo and Navigation */}
          <div
            className={`ltr justify-start items-center gap-8 transition-opacity duration-300 flex h-full`}
          >
            {/* Logo */}
            <LinkComponent href="/">
              {logoText && (
                <div className="h-full bg-[--primary] text-white grid place-items-center">
                  <div className="group relative h-8 cursor-pointer overflow-hidden px-2 grid place-items-center">
                    <span className="block transition-transform duration-300 group-hover:-translate-y-full">
                      <span className="block text-2xl font-semibold text-[--color-foreground]">
                        {logoText}
                      </span>
                    </span>
                    <span className="translate-y-full transition-transform duration-300 group-hover:-translate-y-full">
                      <span className="block text-2xl font-semibold text-[--color-foreground]">
                        {logoText}
                      </span>
                    </span>
                  </div>
                </div>
              )}
              {logoImg && (
                <div>
                  <img src={logoImg} className="h-auto w-[200px]" />
                </div>
              )}
            </LinkComponent>

            {/* Main Navigation */}
            <div className={`hidden lg:items-center lg:space-x-8 lg:flex `}>
              {navigationLinks.map((link, index) => (
                <LinkComponent key={index} href={link.href}>
                  <Button
                    variant="ghost"
                    className="relative text-[--color-muted-foreground] hover:text-[--color-foreground] after:absolute after:-bottom-1 px-0 after:left-0 after:h-[0.5px] after:w-0 after:bg-[--color-foreground] after:transition-all after:duration-300 hover:after:w-full"
                  >
                    {link.label}
                  </Button>
                </LinkComponent>
              ))}
            </div>
          </div>

          {/* Search Bar */}
        </div>
      </nav>

      {/* Add padding to body when navbar is fixed to prevent content jump */}
      {isScrolled && <div className="h-20" />}

      {/* Mobile Menu Dropdown */}
      <div
        className={`fixed inset-0 bg-[--color-background] z-40 transform transition-transform duration-300 ease-in-out lg:hidden bg-white ${
          isMobileMenuOpen ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div className="flex flex-col py-6 px-4 sm:px-10 space-y-6 h-full justify-center">
          {navigationLinks.map((link, index) => (
            <LinkComponent key={index} href={link.href}>
              <Button
                variant="link"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full justify-start text-left text-xl sm:text-3xl font-normal text-[--color-foreground] hover:bg-[--color-accent] hover:text-[--color-accent-foreground]"
              >
                {link.label}
              </Button>
            </LinkComponent>
          ))}
        </div>
      </div>
    </>
  );
};
