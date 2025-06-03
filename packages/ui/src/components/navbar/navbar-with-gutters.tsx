"use client";

import { type ReactNode, useState } from "react";
import { Button } from "@blueprint/ui-shadcn";
import { AlignRight, Search, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

interface NavbarWithGuttersProps {
  logoImg?: string;
  logoText?: String
}

export const NavbarWithGutters = ({
  logoImg,
  logoText
}: NavbarWithGuttersProps) => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Backdrop when search is open */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
            onClick={() => setIsSearchOpen(false)}
          />
        )}
      </AnimatePresence>
      <nav className={`w-full border-b border-[--sidebar-border] bg-[--color-background] ${isSearchOpen && 'bg-[--primary] text-white'} relative z-50`}>
        <div className={`container mx-auto flex h-20 items-center px-4 sm:px-6 lg:px-8 ${!isSearchOpen && 'justify-between'}`}>
          {/* Logo and Navigation */}
          <div className={`ltr justify-start gap-8 transition-opacity duration-300 ${isSearchOpen ? 'lg:flex hidden' : 'flex'} h-full`}>
            {/* Logo */}
            { logoText && <div className="h-full bg-[--primary] text-white grid place-items-center">
              <div className="group relative h-8 cursor-pointer overflow-hidden w-20 grid place-items-center">
                <span className="absolute top-0 block transition-transform duration-300 group-hover:-translate-y-full">
                  <span className="block text-2xl font-semibold text-[--color-foreground]">{logoText}</span>
                </span>
                <span className="absolute translate-y-full transition-transform duration-300 group-hover:translate-y-0">
                  <span className="block text-2xl font-semibold text-[--color-foreground]">{logoText}</span>
                </span>
              </div>
            </div>}

            {/* Main Navigation */}
            <div className={`hidden lg:items-center lg:space-x-8 ${isSearchOpen ? 'hidden' : 'lg:flex'}`}>
              <Button 
                variant="ghost" 
                className="relative text-[--color-muted-foreground] hover:text-[--color-foreground] after:absolute after:-bottom-1 px-0 after:left-0 after:h-[0.5px] after:w-0 after:bg-[--color-foreground] after:transition-all after:duration-300 hover:after:w-full"
              >
                Unser Team
              </Button>
              <Button 
                variant="ghost" 
                className="relative text-[--color-muted-foreground] hover:text-[--color-foreground] after:absolute after:-bottom-1 px-0 after:left-0 after:h-[0.5px] after:w-0 after:bg-[--color-foreground] after:transition-all after:duration-300 hover:after:w-full"
              >
                Private Psychotherapie
              </Button>
              <Button 
                variant="ghost" 
                className="relative text-[--color-muted-foreground] hover:text-[--color-foreground] after:absolute after:-bottom-1 px-0 after:left-0 after:h-[0.5px] after:w-0 after:bg-[--color-foreground] after:transition-all after:duration-300 hover:after:w-full"
              >
                Kontakt
              </Button>
              <Button 
                variant="ghost" 
                className="relative text-[--color-muted-foreground] hover:text-[--color-foreground] after:absolute after:-bottom-1 px-0 after:left-0 after:h-[0.5px] after:w-0 after:bg-[--color-foreground] after:transition-all after:duration-300 hover:after:w-full"
              >
                Kosten
              </Button>
              <Button 
                variant="ghost" 
                className="relative text-[--color-muted-foreground] hover:text-[--color-foreground] after:absolute after:-bottom-1 px-0 after:left-0 after:h-[0.5px] after:w-0 after:bg-[--color-foreground] after:transition-all after:duration-300 hover:after:w-full"
              >
                Häufige Fragen
              </Button>
            </div>
          </div>

          {/* Right side items */}
          <div className="flex items-center space-x-3">
            <button 
              onClick={() => setIsSearchOpen(true)}
              className={`rounded-full p-2 text-[--color-muted-foreground] hover:bg-[--color-accent] hover:text-[--color-accent-foreground]`}
            >
              <Search className="h-5 w-5" />
            </button>
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`rounded-full p-2 text-[--color-muted-foreground] hover:bg-[--color-accent] hover:text-[--color-accent-foreground] lg:hidden ${isSearchOpen && '!hidden'}`}
            >
              {isMobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <AlignRight className="h-5 w-5" />
              )}
            </button>
          </div>

          {/* Search Bar */}
          <div className={`w-full transition-all duration-300 ${isSearchOpen ? 'block' : 'hidden'}`}>
            <div className="relative">
              <input
                type="text"
                placeholder="Stichwort, Name, Rechtsgebiet, ..."
                className="w-full h-12 pl-4 pr-12 rounded-md bg-[--color-background] border border-[--primary] text-[--color-foreground] focus:outline-none focus:ring-2 focus:ring-[--color-ring]"
              />
              <button 
                onClick={() => setIsSearchOpen(false)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[--color-muted-foreground] hover:text-[--color-foreground]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      <div 
        className={`fixed inset-0 bg-[--color-background] z-40 transform transition-transform duration-300 ease-in-out lg:hidden bg-white ${
          isMobileMenuOpen ? 'translate-y-0' : '-translate-y-full'
        }`}
      >
        <div className="flex flex-col p-6 space-y-6 h-full justify-center">
          <Button 
            variant="link"
            onClick={() => setIsMobileMenuOpen(false)}
            className="w-full justify-start text-left text-xl sm:text-3xl font-normal text-[--color-foreground] hover:bg-[--color-accent] hover:text-[--color-accent-foreground]"
          >
            Unser Team
          </Button>
          <Button 
            variant="link"
            onClick={() => setIsMobileMenuOpen(false)}
            className="w-full justify-start text-left text-xl sm:text-3xl font-normal text-[--color-foreground] hover:bg-[--color-accent] hover:text-[--color-accent-foreground]"
          >
            Private Psychotherapie
          </Button>
          <Button 
            variant="link"
            onClick={() => setIsMobileMenuOpen(false)}
            className="w-full justify-start text-left text-xl sm:text-3xl font-normal text-[--color-foreground] hover:bg-[--color-accent] hover:text-[--color-accent-foreground]"
          >
            Kontakt
          </Button>
          <Button 
            variant="link"
            onClick={() => setIsMobileMenuOpen(false)}
            className="w-full justify-start text-left text-xl sm:text-3xl font-normal text-[--color-foreground] hover:bg-[--color-accent] hover:text-[--color-accent-foreground]"
          >
            Kosten
          </Button>
          <Button 
            variant="link"
            onClick={() => setIsMobileMenuOpen(false)}
            className="w-full justify-start text-left text-xl sm:text-3xl font-normal text-[--color-foreground] hover:bg-[--color-accent] hover:text-[--color-accent-foreground]"
          >
            Häufige Fragen
          </Button>
        </div>
      </div>
    </>
  );
};
