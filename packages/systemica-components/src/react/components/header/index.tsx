'use client';

import { useState, ReactElement } from 'react';
import DropdownMenu from './dropdownMenu';
import DesktopNavigation from './desktopNavigation';
import Profile from './profile';
import BurgerMenu from './burgerMenu';
import MobileNavigation from './mobileNavigation';

const Header = ({ isInstitut, desktopLinks, logoSrc }: { isInstitut: boolean; desktopLinks: { mobileMenuLinks?: any[]; desktopLinks: any[] }; logoSrc: string }) => {
  const [activeMenu, setActiveMenu] = useState<ReactElement[] | null>(null);

  return (
    <div className="relative">
      <div className="fixed left-0 top-0 z-20 w-screen bg-[#005859] text-white">
        <div className="relative flex h-14 max-w-6xl items-center justify-between p-4 sm:gap-10 md:m-auto md:h-auto md:px-3 md:py-[0.8rem]">
          {isInstitut ? <MobileNavigation mobileNavigationLinks={desktopLinks.mobileMenuLinks ?? []} /> : <BurgerMenu menuLinks={desktopLinks.desktopLinks} />}
          <div className="flex-1 grid place-content-center md:flex-none max-w-6">
            <a href={'/'} className="translate-x-4 md:translate-x-0">
              <img src={logoSrc} alt="Systemica Logo" className="h-8 w-auto" />
            </a>
          </div>
          <DesktopNavigation setActiveMenu={setActiveMenu} desktopLinks={desktopLinks.desktopLinks} isInstitut={isInstitut} />
          <Profile isInstitut={isInstitut} />
        </div>
      </div>
      {activeMenu && isInstitut && <DropdownMenu activeMenu={activeMenu} setActiveMenu={setActiveMenu} />}
    </div>
  );
};

export default Header;
