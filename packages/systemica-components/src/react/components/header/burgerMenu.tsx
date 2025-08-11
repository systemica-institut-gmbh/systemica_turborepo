'use client';

import React, { useState, Dispatch, SetStateAction } from 'react';
import PingAnimation from '../pingAnimation/pingAnimation';

interface MenuLink {
  label: string;
  href: string;
}

interface BurgerMenuProps {
  menuLinks: MenuLink[];
  // Optional props for advanced functionality
  activeTabIndex?: number | null;
  setActiveTabIndex?: Dispatch<SetStateAction<number | null>>;
  // Optional external control of menu state
  externalMenuState?: boolean;
  setExternalMenuState?: Dispatch<SetStateAction<boolean>>;
}

const BurgerMenu: React.FC<BurgerMenuProps> = ({ menuLinks, activeTabIndex = null, setActiveTabIndex, externalMenuState, setExternalMenuState }) => {
  // Use internal state if no external state is provided
  const [internalMenuState, setInternalMenuState] = useState(false);

  // Determine which state and setter to use
  const menuIsOpen = externalMenuState !== undefined ? externalMenuState : internalMenuState;
  const setMenuIsOpen = setExternalMenuState || setInternalMenuState;

  const handleHamburgerClick = () => {
    if (activeTabIndex !== null && setActiveTabIndex) {
      setActiveTabIndex(null);
    } else {
      setMenuIsOpen(!menuIsOpen);
    }
  };

  const handleMenuItemClick = () => {
    setMenuIsOpen(false);
    // Also reset active tab if it exists
    if (setActiveTabIndex) {
      setActiveTabIndex(null);
    }
  };

  // Determine hamburger animation state based on menu and active tab
  const isActiveTabMode = activeTabIndex !== undefined && activeTabIndex !== null;
  const shouldShowX = menuIsOpen && !isActiveTabMode;
  const shouldShowArrow = menuIsOpen && isActiveTabMode;

  return (
    <div className="md:hidden">
      {/* Hamburger Icon */}
      <div className="grid items-center justify-between h-6 cursor-pointer transition-all" onClick={handleHamburgerClick}>
        <div
          className={`h-[2px] w-6 bg-white rounded-sm origin-top-left transition-all duration-300 ${
            shouldShowX ? 'rotate-45' : shouldShowArrow ? '-rotate-[40deg] translate-y-[0.55rem] w-[1rem]' : ''
          }`}
        ></div>
        <div className={`h-[2px] w-6 bg-white rounded-sm transition-all duration-300 ${menuIsOpen ? 'opacity-0' : ''}`}></div>
        <div
          className={`h-[2px] w-6 bg-white rounded-sm origin-bottom-left transition-all duration-300 ${
            shouldShowX ? '-rotate-45' : shouldShowArrow ? 'rotate-[40deg] -translate-y-[0.55rem] w-[1rem]' : ''
          }`}
        ></div>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`absolute top-14 left-0 w-screen bg-white overflow-hidden transition-all duration-200 origin-top ${menuIsOpen ? 'h-[calc(100vh-3.5rem)]' : 'h-0'}`}>
        <ul className="h-full flex flex-col pt-10">
          {menuLinks.map(link => (
            <li key={link.label} className="font-bold py-2 mb-2 flex items-center px-4" onClick={handleMenuItemClick}>
              <a href={link.href} className="text-[#363f4a] text-xl w-full h-full grid items-center">
                <span className="relative w-fit h-fit menu-link">
                  {link.label}
                  {link.label === 'Portal' && <PingAnimation />}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default BurgerMenu;
