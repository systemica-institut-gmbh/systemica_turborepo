'use client';

import { useState } from 'react';
import DesktopMenu from './DesktopMenu';
import MobileMenu from './mobileMenu';
import MenuLogo from './MenuLogo';
import Profile from './Profile';
import ModernMenuContent from './ModernMenuContent';

const Header = () => {
  const [activeMenu, setActiveMenu] = useState<JSX.Element[] | null>(
    null
  );

  return (
    <div className='relative'>
      <div className='bg-[#005859] text-white fixed top-0 left-0 w-screen z-20'>
        <div className='p-4 md:py-[0.8rem] md:px-3 flex h-14 md:h-auto relative justify-between items-center sm:gap-10 max-w-6xl md:m-auto'>
          <MobileMenu />
          <MenuLogo />
          <DesktopMenu setActiveMenu={setActiveMenu} />
          <Profile />
        </div>
      </div>
      {activeMenu && (
        <ModernMenuContent
          activeMenu={activeMenu}
          setActiveMenu={setActiveMenu}
        />
      )}
    </div>
  );
};

export default Header;
